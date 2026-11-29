const supabaseConfig = require('../config/supabase');
const { AppError, ValidationError, NotFoundError, ServiceUnavailableError } = require('../utils/errors');
const { isValidUUID, sanitizeString } = require('../utils/validators');
const logger = require('../utils/logger');

const VALID_PRIORITIES = new Set(['low', 'medium', 'high', 'critical']);
const VALID_EXAM_STATUSES = new Set(['upcoming', 'completed', 'cancelled']);
const VALID_PLAN_STATUSES = new Set(['active', 'completed', 'archived']);
const VALID_TASK_STATUSES = new Set(['pending', 'in_progress', 'completed']);
const VALID_TASK_TYPES = new Set(['topic', 'task', 'daily_goal', 'revision', 'pyq_practice']);
const VALID_REMINDER_CATEGORIES = new Set(['exam_alert', 'overdue_task', 'daily_goal', 'custom']);

function getDb(accessToken) {
    const client = supabaseConfig.createUserSupabaseClient(accessToken);
    if (!client) throw new ServiceUnavailableError();
    return client;
}

function handleDbError(err, context = 'planner_db') {
    if (!err) return;
    const msg = err.message || '';
    logger.warn(context, { message: msg, code: err.code });
    if (msg.includes('does not exist') || err.code === '42P01' || err.code === 'PGRST205') {
        throw new AppError(
            'Study Planner database tables are not initialized yet. Run db/migrations/002_study_planner.sql on Supabase.',
            503,
            'PLANNER_MIGRATION_REQUIRED'
        );
    }
    throw new AppError('Unable to process study planner request.', 500, 'DATABASE_ERROR');
}

function toDateOnly(dateInput) {
    if (!dateInput) return null;
    const str = String(dateInput).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(str)) return str;
    const d = new Date(str);
    if (Number.isNaN(d.getTime())) return null;
    return d.toISOString().slice(0, 10);
}

function toIsoTimestamp(dateInput) {
    if (!dateInput) return null;
    const d = new Date(String(dateInput).trim());
    if (Number.isNaN(d.getTime())) return null;
    return d.toISOString();
}

function addDays(dateStr, delta) {
    const [y, m, d] = dateStr.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d + delta));
    return dt.toISOString().slice(0, 10);
}

function getTodayDateString(now = new Date()) {
    return now.toISOString().slice(0, 10);
}

function assertValidUuid(id, label = 'Resource ID') {
    if (!isValidUUID(id)) {
        throw new ValidationError(`Invalid ${label}.`);
    }
}

async function assertOwnedRecord(db, table, id, userId, label) {
    assertValidUuid(id, label);
    const { data, error } = await db
        .from(table)
        .select('id')
        .eq('id', id)
        .eq('user_id', userId)
        .maybeSingle();
    if (error) handleDbError(error, `${table}_lookup`);
    if (!data) throw new NotFoundError(`${label} not found.`);
    return data;
}

/**
 * Pure analytics helper computing exam countdowns, overdue tasks, daily goals,
 * subject-wise completion percentages, and dynamic deadline alerts.
 */
function computeDashboardAnalytics({ exams = [], plans = [], tasks = [], reminders = [], now = new Date() }) {
    const todayStr = getTodayDateString(now);
    const nowMs = now.getTime();

    const upcomingExams = exams
        .filter(e => e.status !== 'cancelled' && e.status !== 'completed')
        .map(e => {
            const examMs = new Date(e.exam_date).getTime();
            const diffMs = examMs - nowMs;
            const daysRemaining = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
            const hoursRemaining = Math.max(0, Math.round(diffMs / (1000 * 60 * 60)));
            return {
                ...e,
                isPast: diffMs < 0,
                daysRemaining,
                hoursRemaining
            };
        })
        .sort((a, b) => new Date(a.exam_date).getTime() - new Date(b.exam_date).getTime());

    const activeFutureExams = upcomingExams.filter(e => !e.isPast);
    const nextExam = activeFutureExams[0] || upcomingExams[0] || null;

    let completedTopics = 0;
    let inProgressTopics = 0;
    let pendingTopics = 0;
    let overdueCount = 0;
    let dailyTotal = 0;
    let dailyCompleted = 0;
    let totalEstimatedMinutes = 0;
    let completedMinutes = 0;

    const subjectMap = new Map();
    const ensureSubject = (subj) => {
        const key = (subj || 'General').trim();
        if (!subjectMap.has(key)) {
            subjectMap.set(key, {
                subject: key,
                totalTasks: 0,
                completedTasks: 0,
                inProgressTasks: 0,
                pendingTasks: 0,
                overdueTasks: 0,
                plansCount: 0,
                completionPct: 0,
                nextExamDate: null
            });
        }
        return subjectMap.get(key);
    };

    for (const p of plans) {
        const s = ensureSubject(p.subject);
        s.plansCount++;
    }

    for (const e of activeFutureExams) {
        const s = ensureSubject(e.subject);
        if (!s.nextExamDate || new Date(e.exam_date) < new Date(s.nextExamDate)) {
            s.nextExamDate = e.exam_date;
        }
    }

    const enrichedTasks = tasks.map(t => {
        const isCompleted = t.status === 'completed';
        const isInProgress = t.status === 'in_progress';
        const targetDate = toDateOnly(t.target_date);
        const isOverdue = Boolean(!isCompleted && targetDate && targetDate < todayStr);
        const isDaily = Boolean(t.is_daily_goal || t.task_type === 'daily_goal' || targetDate === todayStr);
        const estMin = Number.isFinite(t.estimated_minutes) ? t.estimated_minutes : 30;

        totalEstimatedMinutes += estMin;
        if (isCompleted) {
            completedTopics++;
            completedMinutes += estMin;
        } else if (isInProgress) {
            inProgressTopics++;
        } else {
            pendingTopics++;
        }
        if (isOverdue) overdueCount++;
        if (isDaily) {
            dailyTotal++;
            if (isCompleted) dailyCompleted++;
        }

        const sub = ensureSubject(t.subject);
        sub.totalTasks++;
        if (isCompleted) sub.completedTasks++;
        else if (isInProgress) sub.inProgressTasks++;
        else sub.pendingTasks++;
        if (isOverdue) sub.overdueTasks++;

        return {
            ...t,
            isOverdue,
            isToday: targetDate === todayStr
        };
    });

    const subjectProgress = Array.from(subjectMap.values()).map(s => ({
        ...s,
        completionPct: s.totalTasks > 0 ? Math.round((s.completedTasks / s.totalTasks) * 100) : 0
    })).sort((a, b) => b.totalTasks - a.totalTasks || a.subject.localeCompare(b.subject));

    const totalTopics = tasks.length;
    const overallCompletionPct = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;
    const dailyPct = dailyTotal > 0 ? Math.round((dailyCompleted / dailyTotal) * 100) : 0;

    // Synthesize live system alerts from exams & overdue tasks
    const systemAlerts = [];
    for (const ex of activeFutureExams) {
        if (ex.daysRemaining <= 7) {
            systemAlerts.push({
                id: `sys_exam_${ex.id}`,
                isSystem: true,
                category: 'exam_alert',
                severity: ex.daysRemaining <= 2 ? 'critical' : 'warning',
                title: ex.daysRemaining <= 0
                    ? `${ex.subject} exam is today!`
                    : `${ex.subject} in ${ex.daysRemaining} day${ex.daysRemaining === 1 ? '' : 's'}`,
                message: ex.title ? `${ex.title} scheduled for ${new Date(ex.exam_date).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}` : `Scheduled on ${ex.exam_date.slice(0, 10)}`,
                exam_id: ex.id,
                remind_at: ex.exam_date,
                is_read: false
            });
        }
    }

    if (overdueCount > 0) {
        systemAlerts.push({
            id: 'sys_overdue_tasks',
            isSystem: true,
            category: 'overdue_task',
            severity: 'critical',
            title: `${overdueCount} overdue study task${overdueCount === 1 ? '' : 's'}`,
            message: 'Reschedule or complete overdue topics to keep your exam roadmap on track.',
            remind_at: now.toISOString(),
            is_read: false
        });
    }

    if (dailyTotal > 0 && dailyCompleted < dailyTotal) {
        systemAlerts.push({
            id: 'sys_daily_goals',
            isSystem: true,
            category: 'daily_goal',
            severity: 'info',
            title: `${dailyTotal - dailyCompleted} daily goal${dailyTotal - dailyCompleted === 1 ? '' : 's'} left today`,
            message: `Completed ${dailyCompleted}/${dailyTotal} today (${dailyPct}%). Keep the momentum going!`,
            remind_at: now.toISOString(),
            is_read: false
        });
    }

    const activeReminders = reminders.filter(r => !r.is_dismissed);
    const unreadNotificationsCount =
        systemAlerts.length + activeReminders.filter(r => !r.is_read).length;

    return {
        today: todayStr,
        totalExams: exams.length,
        upcomingExamsCount: activeFutureExams.length,
        nextExam,
        totalPlans: plans.length,
        totalTopics,
        completedTopics,
        inProgressTopics,
        pendingTopics,
        overdueCount,
        overallCompletionPct,
        totalEstimatedMinutes,
        completedMinutes,
        dailyGoals: {
            total: dailyTotal,
            completed: dailyCompleted,
            remaining: Math.max(0, dailyTotal - dailyCompleted),
            completionPct: dailyPct
        },
        subjectProgress,
        systemAlerts,
        unreadNotificationsCount,
        enrichedTasks
    };
}

// ── Dashboard Read ──────────────────────────────────────────
async function getDashboard({ userId, accessToken }) {
    const db = getDb(accessToken);

    const [examsRes, plansRes, tasksRes, remindersRes] = await Promise.all([
        db.from('study_exams').select('*').eq('user_id', userId).order('exam_date', { ascending: true }),
        db.from('study_plans').select('*').eq('user_id', userId).order('created_at', { ascending: false }),
        db.from('study_tasks').select('*').eq('user_id', userId).order('target_date', { ascending: true }),
        db.from('study_reminders').select('*').eq('user_id', userId).eq('is_dismissed', false).order('remind_at', { ascending: true })
    ]);

    if (examsRes.error) handleDbError(examsRes.error, 'dashboard_exams');
    if (plansRes.error) handleDbError(plansRes.error, 'dashboard_plans');
    if (tasksRes.error) handleDbError(tasksRes.error, 'dashboard_tasks');
    if (remindersRes.error) handleDbError(remindersRes.error, 'dashboard_reminders');

    const analytics = computeDashboardAnalytics({
        exams: examsRes.data || [],
        plans: plansRes.data || [],
        tasks: tasksRes.data || [],
        reminders: remindersRes.data || []
    });

    return {
        success: true,
        exams: examsRes.data || [],
        plans: plansRes.data || [],
        tasks: analytics.enrichedTasks,
        reminders: remindersRes.data || [],
        summary: {
            today: analytics.today,
            totalExams: analytics.totalExams,
            upcomingExamsCount: analytics.upcomingExamsCount,
            nextExam: analytics.nextExam,
            totalPlans: analytics.totalPlans,
            totalTopics: analytics.totalTopics,
            completedTopics: analytics.completedTopics,
            inProgressTopics: analytics.inProgressTopics,
            pendingTopics: analytics.pendingTopics,
            overdueCount: analytics.overdueCount,
            overallCompletionPct: analytics.overallCompletionPct,
            totalEstimatedMinutes: analytics.totalEstimatedMinutes,
            completedMinutes: analytics.completedMinutes,
            dailyGoals: analytics.dailyGoals,
            subjectProgress: analytics.subjectProgress,
            systemAlerts: analytics.systemAlerts,
            unreadNotificationsCount: analytics.unreadNotificationsCount
        }
    };
}

// ── Exams CRUD ──────────────────────────────────────────────
async function listExams({ userId, accessToken, page = 1, limit = 20, offset = 0, status = '', priority = '', subject = '', sortOrder = 'asc' }) {
    const db = getDb(accessToken);
    let query = db
        .from('study_exams')
        .select('*', { count: 'exact' })
        .eq('user_id', userId)
        .order('exam_date', { ascending: sortOrder !== 'desc' })
        .range(offset, offset + limit - 1);

    if (status && VALID_EXAM_STATUSES.has(status)) query = query.eq('status', status);
    if (priority && VALID_PRIORITIES.has(priority)) query = query.eq('priority', priority);
    if (subject) query = query.ilike('subject', `%${sanitizeString(subject, 100)}%`);

    const { data, count, error } = await query;
    if (error) handleDbError(error, 'list_exams');

    const total = count ?? (data ? data.length : 0);
    return {
        success: true,
        items: data || [],
        pagination: { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) }
    };
}

async function createExam({ userId, accessToken, payload }) {
    const db = getDb(accessToken);
    const subject = sanitizeString(payload?.subject, 120);
    const title = sanitizeString(payload?.title || '', 160);
    const examDateIso = toIsoTimestamp(payload?.exam_date);
    const syllabus = sanitizeString(payload?.syllabus || '', 4000);
    const priority = VALID_PRIORITIES.has(payload?.priority) ? payload.priority : 'medium';
    const notes = sanitizeString(payload?.notes || '', 2000);
    const status = VALID_EXAM_STATUSES.has(payload?.status) ? payload.status : 'upcoming';
    const rawHours = parseInt(payload?.reminder_hours_before, 10);
    const reminderHours = Number.isFinite(rawHours) && rawHours >= 1 && rawHours <= 720 ? rawHours : 24;

    if (!subject) throw new ValidationError('Subject is required.');
    if (!examDateIso) throw new ValidationError('A valid exam_date is required.');

    const { data, error } = await db
        .from('study_exams')
        .insert([{
            user_id: userId,
            subject,
            title,
            exam_date: examDateIso,
            syllabus,
            priority,
            notes,
            status,
            reminder_hours_before: reminderHours
        }])
        .select()
        .single();

    if (error) handleDbError(error, 'create_exam');

    // Auto-create personalized exam reminder
    if (data?.id) {
        const remindAtMs = new Date(examDateIso).getTime() - reminderHours * 3600 * 1000;
        const remindAtIso = new Date(Math.max(Date.now(), remindAtMs)).toISOString();
        const { error: remErr } = await db.from('study_reminders').insert([{
            user_id: userId,
            exam_id: data.id,
            title: `${subject}${title ? ` (${title})` : ''} Exam Reminder`,
            message: `Upcoming ${subject} exam on ${new Date(examDateIso).toLocaleDateString('en-IN')}. Review your syllabus & PYQs!`,
            remind_at: remindAtIso,
            category: 'exam_alert'
        }]);
        if (remErr) logger.warn('auto_exam_reminder_notice', { reason: remErr.message });
    }

    return { success: true, item: data };
}

async function updateExam({ userId, accessToken, id, payload }) {
    assertValidUuid(id, 'exam ID');
    const db = getDb(accessToken);

    const updates = {};
    if (payload?.subject !== undefined) {
        const sub = sanitizeString(payload.subject, 120);
        if (!sub) throw new ValidationError('Subject cannot be empty.');
        updates.subject = sub;
    }
    if (payload?.title !== undefined) updates.title = sanitizeString(payload.title, 160);
    if (payload?.exam_date !== undefined) {
        const iso = toIsoTimestamp(payload.exam_date);
        if (!iso) throw new ValidationError('Invalid exam_date.');
        updates.exam_date = iso;
    }
    if (payload?.syllabus !== undefined) updates.syllabus = sanitizeString(payload.syllabus, 4000);
    if (payload?.priority !== undefined) {
        if (!VALID_PRIORITIES.has(payload.priority)) throw new ValidationError('Invalid priority.');
        updates.priority = payload.priority;
    }
    if (payload?.status !== undefined) {
        if (!VALID_EXAM_STATUSES.has(payload.status)) throw new ValidationError('Invalid exam status.');
        updates.status = payload.status;
    }
    if (payload?.notes !== undefined) updates.notes = sanitizeString(payload.notes, 2000);
    if (payload?.reminder_hours_before !== undefined) {
        const h = parseInt(payload.reminder_hours_before, 10);
        if (!Number.isFinite(h) || h < 1 || h > 720) throw new ValidationError('reminder_hours_before must be 1..720.');
        updates.reminder_hours_before = h;
    }

    if (Object.keys(updates).length === 0) throw new ValidationError('No valid fields to update.');

    const { data, error } = await db
        .from('study_exams')
        .update(updates)
        .eq('id', id)
        .eq('user_id', userId)
        .select()
        .maybeSingle();

    if (error) handleDbError(error, 'update_exam');
    if (!data) throw new NotFoundError('Exam not found.');
    return { success: true, item: data };
}

async function deleteExam({ userId, accessToken, id }) {
    assertValidUuid(id, 'exam ID');
    const db = getDb(accessToken);

    const { data, error } = await db
        .from('study_exams')
        .delete()
        .eq('id', id)
        .eq('user_id', userId)
        .select('id')
        .maybeSingle();

    if (error) handleDbError(error, 'delete_exam');
    if (!data) throw new NotFoundError('Exam not found.');
    return { success: true, deletedId: id };
}

// ── Study Plans CRUD ────────────────────────────────────────
async function listPlans({ userId, accessToken, page = 1, limit = 20, offset = 0, subject = '', status = '' }) {
    const db = getDb(accessToken);
    let query = db
        .from('study_plans')
        .select('*', { count: 'exact' })
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .range(offset, offset + limit - 1);

    if (subject) query = query.ilike('subject', `%${sanitizeString(subject, 100)}%`);
    if (status && VALID_PLAN_STATUSES.has(status)) query = query.eq('status', status);

    const { data: plans, count, error } = await query;
    if (error) handleDbError(error, 'list_plans');

    const planIds = (plans || []).map(p => p.id);
    const statsByPlan = new Map();
    if (planIds.length > 0) {
        const { data: planTasks, error: tErr } = await db
            .from('study_tasks')
            .select('id, plan_id, status')
            .eq('user_id', userId)
            .in('plan_id', planIds);
        if (tErr) handleDbError(tErr, 'list_plans_tasks');

        for (const t of (planTasks || [])) {
            if (!statsByPlan.has(t.plan_id)) statsByPlan.set(t.plan_id, { total: 0, completed: 0 });
            const st = statsByPlan.get(t.plan_id);
            st.total++;
            if (t.status === 'completed') st.completed++;
        }
    }

    const items = (plans || []).map(p => {
        const st = statsByPlan.get(p.id) || { total: 0, completed: 0 };
        return {
            ...p,
            totalTasks: st.total,
            completedTasks: st.completed,
            completionPct: st.total > 0 ? Math.round((st.completed / st.total) * 100) : 0
        };
    });

    const total = count ?? items.length;
    return {
        success: true,
        items,
        pagination: { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) }
    };
}

async function createPlan({ userId, accessToken, payload }) {
    const db = getDb(accessToken);
    const subject = sanitizeString(payload?.subject, 120);
    const title = sanitizeString(payload?.title, 160);
    const targetDate = payload?.target_date ? toDateOnly(payload.target_date) : null;
    const priority = VALID_PRIORITIES.has(payload?.priority) ? payload.priority : 'medium';
    const rawGoal = parseInt(payload?.daily_goal_minutes, 10);
    const dailyGoalMinutes = Number.isFinite(rawGoal) && rawGoal >= 10 && rawGoal <= 720 ? rawGoal : 60;
    const notes = sanitizeString(payload?.notes || '', 2000);
    const examId = payload?.exam_id || null;

    if (!subject) throw new ValidationError('Subject is required.');
    if (!title) throw new ValidationError('Study plan title is required.');
    if (payload?.target_date && !targetDate) throw new ValidationError('Invalid target_date.');
    if (examId) await assertOwnedRecord(db, 'study_exams', examId, userId, 'Linked exam');

    const { data, error } = await db
        .from('study_plans')
        .insert([{
            user_id: userId,
            exam_id: examId,
            subject,
            title,
            target_date: targetDate,
            priority,
            daily_goal_minutes: dailyGoalMinutes,
            notes,
            status: 'active'
        }])
        .select()
        .single();

    if (error) handleDbError(error, 'create_plan');
    return { success: true, item: data };
}

async function updatePlan({ userId, accessToken, id, payload }) {
    assertValidUuid(id, 'plan ID');
    const db = getDb(accessToken);
    const updates = {};

    if (payload?.subject !== undefined) {
        const s = sanitizeString(payload.subject, 120);
        if (!s) throw new ValidationError('Subject cannot be empty.');
        updates.subject = s;
    }
    if (payload?.title !== undefined) {
        const t = sanitizeString(payload.title, 160);
        if (!t) throw new ValidationError('Title cannot be empty.');
        updates.title = t;
    }
    if (payload?.target_date !== undefined) {
        if (payload.target_date === null || payload.target_date === '') updates.target_date = null;
        else {
            const d = toDateOnly(payload.target_date);
            if (!d) throw new ValidationError('Invalid target_date.');
            updates.target_date = d;
        }
    }
    if (payload?.priority !== undefined) {
        if (!VALID_PRIORITIES.has(payload.priority)) throw new ValidationError('Invalid priority.');
        updates.priority = payload.priority;
    }
    if (payload?.status !== undefined) {
        if (!VALID_PLAN_STATUSES.has(payload.status)) throw new ValidationError('Invalid plan status.');
        updates.status = payload.status;
    }
    if (payload?.daily_goal_minutes !== undefined) {
        const m = parseInt(payload.daily_goal_minutes, 10);
        if (!Number.isFinite(m) || m < 10 || m > 720) throw new ValidationError('daily_goal_minutes must be 10..720.');
        updates.daily_goal_minutes = m;
    }
    if (payload?.exam_id !== undefined) {
        if (!payload.exam_id) updates.exam_id = null;
        else {
            await assertOwnedRecord(db, 'study_exams', payload.exam_id, userId, 'Linked exam');
            updates.exam_id = payload.exam_id;
        }
    }
    if (payload?.notes !== undefined) updates.notes = sanitizeString(payload.notes, 2000);

    if (Object.keys(updates).length === 0) throw new ValidationError('No valid fields to update.');

    const { data, error } = await db
        .from('study_plans')
        .update(updates)
        .eq('id', id)
        .eq('user_id', userId)
        .select()
        .maybeSingle();

    if (error) handleDbError(error, 'update_plan');
    if (!data) throw new NotFoundError('Study plan not found.');
    return { success: true, item: data };
}

async function deletePlan({ userId, accessToken, id }) {
    assertValidUuid(id, 'plan ID');
    const db = getDb(accessToken);

    const { data, error } = await db
        .from('study_plans')
        .delete()
        .eq('id', id)
        .eq('user_id', userId)
        .select('id')
        .maybeSingle();

    if (error) handleDbError(error, 'delete_plan');
    if (!data) throw new NotFoundError('Study plan not found.');
    return { success: true, deletedId: id };
}

// ── Topics, Tasks & Daily Goals CRUD ────────────────────────
async function listTasks({ userId, accessToken, page = 1, limit = 30, offset = 0, planId = '', subject = '', status = '', priority = '', isDailyGoal = '', date = '', from = '', to = '', sortOrder = 'asc' }) {
    const db = getDb(accessToken);
    let query = db
        .from('study_tasks')
        .select('*', { count: 'exact' })
        .eq('user_id', userId)
        .order('target_date', { ascending: sortOrder !== 'desc' })
        .range(offset, offset + limit - 1);

    if (planId) {
        assertValidUuid(planId, 'plan ID');
        query = query.eq('plan_id', planId);
    }
    if (subject) query = query.ilike('subject', `%${sanitizeString(subject, 100)}%`);
    if (status && VALID_TASK_STATUSES.has(status)) query = query.eq('status', status);
    if (priority && VALID_PRIORITIES.has(priority)) query = query.eq('priority', priority);
    if (isDailyGoal === 'true') query = query.eq('is_daily_goal', true);
    if (date && toDateOnly(date)) query = query.eq('target_date', toDateOnly(date));
    if (from && toDateOnly(from)) query = query.gte('target_date', toDateOnly(from));
    if (to && toDateOnly(to)) query = query.lte('target_date', toDateOnly(to));

    const { data, count, error } = await query;
    if (error) handleDbError(error, 'list_tasks');

    const todayStr = getTodayDateString();
    const items = (data || []).map(t => ({
        ...t,
        isOverdue: Boolean(t.status !== 'completed' && t.target_date && t.target_date < todayStr),
        isToday: t.target_date === todayStr
    }));

    const total = count ?? items.length;
    return {
        success: true,
        items,
        pagination: { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) }
    };
}

async function createTask({ userId, accessToken, payload }) {
    const db = getDb(accessToken);
    const title = sanitizeString(payload?.title, 200);
    const subject = sanitizeString(payload?.subject, 120);
    const topic = sanitizeString(payload?.topic || '', 160);
    const taskType = VALID_TASK_TYPES.has(payload?.task_type) ? payload.task_type : 'topic';
    const targetDate = toDateOnly(payload?.target_date || getTodayDateString());
    const priority = VALID_PRIORITIES.has(payload?.priority) ? payload.priority : 'medium';
    const status = VALID_TASK_STATUSES.has(payload?.status) ? payload.status : 'pending';
    const isDailyGoal = Boolean(payload?.is_daily_goal || taskType === 'daily_goal');
    const rawMins = parseInt(payload?.estimated_minutes, 10);
    const estimatedMinutes = Number.isFinite(rawMins) && rawMins >= 5 && rawMins <= 600 ? rawMins : 30;
    const notes = sanitizeString(payload?.notes || '', 1000);
    const planId = payload?.plan_id || null;
    const examId = payload?.exam_id || null;

    if (!title) throw new ValidationError('Task / topic title is required.');
    if (!subject) throw new ValidationError('Subject is required.');
    if (!targetDate) throw new ValidationError('Invalid target_date.');

    if (planId) await assertOwnedRecord(db, 'study_plans', planId, userId, 'Study plan');
    if (examId) await assertOwnedRecord(db, 'study_exams', examId, userId, 'Exam');

    const { data, error } = await db
        .from('study_tasks')
        .insert([{
            user_id: userId,
            plan_id: planId,
            exam_id: examId,
            subject,
            title,
            topic,
            task_type: taskType,
            target_date: targetDate,
            priority,
            status,
            is_daily_goal: isDailyGoal,
            estimated_minutes: estimatedMinutes,
            notes,
            completed_at: status === 'completed' ? new Date().toISOString() : null
        }])
        .select()
        .single();

    if (error) handleDbError(error, 'create_task');
    return { success: true, item: data };
}

async function updateTask({ userId, accessToken, id, payload }) {
    assertValidUuid(id, 'task ID');
    const db = getDb(accessToken);
    const updates = {};

    if (payload?.title !== undefined) {
        const t = sanitizeString(payload.title, 200);
        if (!t) throw new ValidationError('Title cannot be empty.');
        updates.title = t;
    }
    if (payload?.subject !== undefined) {
        const s = sanitizeString(payload.subject, 120);
        if (!s) throw new ValidationError('Subject cannot be empty.');
        updates.subject = s;
    }
    if (payload?.topic !== undefined) updates.topic = sanitizeString(payload.topic, 160);
    if (payload?.task_type !== undefined) {
        if (!VALID_TASK_TYPES.has(payload.task_type)) throw new ValidationError('Invalid task_type.');
        updates.task_type = payload.task_type;
    }
    if (payload?.target_date !== undefined) {
        const d = toDateOnly(payload.target_date);
        if (!d) throw new ValidationError('Invalid target_date.');
        updates.target_date = d;
    }
    if (payload?.priority !== undefined) {
        if (!VALID_PRIORITIES.has(payload.priority)) throw new ValidationError('Invalid priority.');
        updates.priority = payload.priority;
    }
    if (payload?.status !== undefined) {
        if (!VALID_TASK_STATUSES.has(payload.status)) throw new ValidationError('Invalid task status.');
        updates.status = payload.status;
        updates.completed_at = payload.status === 'completed' ? new Date().toISOString() : null;
    }
    if (payload?.is_daily_goal !== undefined) updates.is_daily_goal = Boolean(payload.is_daily_goal);
    if (payload?.estimated_minutes !== undefined) {
        const m = parseInt(payload.estimated_minutes, 10);
        if (!Number.isFinite(m) || m < 5 || m > 600) throw new ValidationError('estimated_minutes must be 5..600.');
        updates.estimated_minutes = m;
    }
    if (payload?.notes !== undefined) updates.notes = sanitizeString(payload.notes, 1000);
    if (payload?.plan_id !== undefined) {
        if (!payload.plan_id) updates.plan_id = null;
        else {
            await assertOwnedRecord(db, 'study_plans', payload.plan_id, userId, 'Study plan');
            updates.plan_id = payload.plan_id;
        }
    }

    if (Object.keys(updates).length === 0) throw new ValidationError('No valid fields to update.');

    const { data, error } = await db
        .from('study_tasks')
        .update(updates)
        .eq('id', id)
        .eq('user_id', userId)
        .select()
        .maybeSingle();

    if (error) handleDbError(error, 'update_task');
    if (!data) throw new NotFoundError('Study task not found.');
    return { success: true, item: data };
}

async function deleteTask({ userId, accessToken, id }) {
    assertValidUuid(id, 'task ID');
    const db = getDb(accessToken);

    const { data, error } = await db
        .from('study_tasks')
        .delete()
        .eq('id', id)
        .eq('user_id', userId)
        .select('id')
        .maybeSingle();

    if (error) handleDbError(error, 'delete_task');
    if (!data) throw new NotFoundError('Study task not found.');
    return { success: true, deletedId: id };
}

// ── Schedule (Daily / Weekly / Monthly Calendar) ────────────
async function getSchedule({ userId, accessToken, view = 'weekly', date = '' }) {
    const db = getDb(accessToken);
    const anchor = toDateOnly(date) || getTodayDateString();
    let start = anchor;
    let end = anchor;

    if (view === 'weekly') {
        const [y, m, d] = anchor.split('-').map(Number);
        const dt = new Date(Date.UTC(y, m - 1, d));
        const dayOfWeek = dt.getUTCDay(); // 0=Sun
        start = addDays(anchor, -dayOfWeek);
        end = addDays(start, 6);
    } else if (view === 'monthly') {
        const [y, m] = anchor.split('-').map(Number);
        const firstDay = new Date(Date.UTC(y, m - 1, 1));
        const lastDay = new Date(Date.UTC(y, m, 0));
        start = firstDay.toISOString().slice(0, 10);
        end = lastDay.toISOString().slice(0, 10);
    }

    const [examsRes, tasksRes] = await Promise.all([
        db.from('study_exams')
            .select('*')
            .eq('user_id', userId)
            .gte('exam_date', `${start}T00:00:00.000Z`)
            .lte('exam_date', `${end}T23:59:59.999Z`)
            .order('exam_date', { ascending: true }),
        db.from('study_tasks')
            .select('*')
            .eq('user_id', userId)
            .gte('target_date', start)
            .lte('target_date', end)
            .order('target_date', { ascending: true })
    ]);

    if (examsRes.error) handleDbError(examsRes.error, 'schedule_exams');
    if (tasksRes.error) handleDbError(tasksRes.error, 'schedule_tasks');

    const byDate = {};
    for (const ex of (examsRes.data || [])) {
        const key = String(ex.exam_date).slice(0, 10);
        if (!byDate[key]) byDate[key] = { exams: [], tasks: [] };
        byDate[key].exams.push(ex);
    }
    for (const tk of (tasksRes.data || [])) {
        const key = toDateOnly(tk.target_date);
        if (!byDate[key]) byDate[key] = { exams: [], tasks: [] };
        byDate[key].tasks.push(tk);
    }

    return {
        success: true,
        view,
        anchor,
        range: { start, end },
        byDate,
        exams: examsRes.data || [],
        tasks: tasksRes.data || []
    };
}

// ── Personalized Reminders & Notification Centre ────────────
async function listReminders({ userId, accessToken }) {
    const db = getDb(accessToken);
    const [remRes, examsRes, tasksRes] = await Promise.all([
        db.from('study_reminders')
            .select('*')
            .eq('user_id', userId)
            .eq('is_dismissed', false)
            .order('remind_at', { ascending: true }),
        db.from('study_exams').select('id, subject, title, exam_date, status').eq('user_id', userId),
        db.from('study_tasks').select('id, status, target_date, is_daily_goal, task_type').eq('user_id', userId)
    ]);

    if (remRes.error) handleDbError(remRes.error, 'list_reminders');
    if (examsRes.error) handleDbError(examsRes.error, 'list_reminders_exams');
    if (tasksRes.error) handleDbError(tasksRes.error, 'list_reminders_tasks');

    const analytics = computeDashboardAnalytics({
        exams: examsRes.data || [],
        tasks: tasksRes.data || [],
        reminders: remRes.data || []
    });

    return {
        success: true,
        reminders: remRes.data || [],
        systemAlerts: analytics.systemAlerts,
        unreadCount: analytics.unreadNotificationsCount
    };
}

async function createReminder({ userId, accessToken, payload }) {
    const db = getDb(accessToken);
    const title = sanitizeString(payload?.title, 180);
    const message = sanitizeString(payload?.message || '', 600);
    const remindAt = toIsoTimestamp(payload?.remind_at);
    const category = VALID_REMINDER_CATEGORIES.has(payload?.category) ? payload.category : 'custom';
    const examId = payload?.exam_id || null;
    const taskId = payload?.task_id || null;

    if (!title) throw new ValidationError('Reminder title is required.');
    if (!remindAt) throw new ValidationError('Valid remind_at timestamp is required.');
    if (examId) await assertOwnedRecord(db, 'study_exams', examId, userId, 'Exam');
    if (taskId) await assertOwnedRecord(db, 'study_tasks', taskId, userId, 'Task');

    const { data, error } = await db
        .from('study_reminders')
        .insert([{
            user_id: userId,
            exam_id: examId,
            task_id: taskId,
            title,
            message,
            remind_at: remindAt,
            category
        }])
        .select()
        .single();

    if (error) handleDbError(error, 'create_reminder');
    return { success: true, item: data };
}

async function updateReminder({ userId, accessToken, id, payload }) {
    assertValidUuid(id, 'reminder ID');
    const db = getDb(accessToken);
    const updates = {};
    if (payload?.is_read !== undefined) updates.is_read = Boolean(payload.is_read);
    if (payload?.is_dismissed !== undefined) updates.is_dismissed = Boolean(payload.is_dismissed);
    if (payload?.title !== undefined) {
        const t = sanitizeString(payload.title, 180);
        if (!t) throw new ValidationError('Title cannot be empty.');
        updates.title = t;
    }
    if (Object.keys(updates).length === 0) throw new ValidationError('No valid fields to update.');

    const { data, error } = await db
        .from('study_reminders')
        .update(updates)
        .eq('id', id)
        .eq('user_id', userId)
        .select()
        .maybeSingle();

    if (error) handleDbError(error, 'update_reminder');
    if (!data) throw new NotFoundError('Reminder not found.');
    return { success: true, item: data };
}

async function deleteReminder({ userId, accessToken, id }) {
    assertValidUuid(id, 'reminder ID');
    const db = getDb(accessToken);

    const { data, error } = await db
        .from('study_reminders')
        .delete()
        .eq('id', id)
        .eq('user_id', userId)
        .select('id')
        .maybeSingle();

    if (error) handleDbError(error, 'delete_reminder');
    if (!data) throw new NotFoundError('Reminder not found.');
    return { success: true, deletedId: id };
}

module.exports = {
    computeDashboardAnalytics,
    getDashboard,
    listExams,
    createExam,
    updateExam,
    deleteExam,
    listPlans,
    createPlan,
    updatePlan,
    deletePlan,
    listTasks,
    createTask,
    updateTask,
    deleteTask,
    getSchedule,
    listReminders,
    createReminder,
    updateReminder,
    deleteReminder
};
