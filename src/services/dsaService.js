const supabaseConfig = require('../config/supabase');
const catalog = require('../data/dsaCatalog');
const { AppError, ValidationError, NotFoundError, ServiceUnavailableError } = require('../utils/errors');
const { sanitizeString } = require('../utils/validators');
const logger = require('../utils/logger');

const VALID_TOPIC_STATUSES = new Set(['not_started', 'in_progress', 'completed', 'needs_revision']);
const VALID_PROBLEM_STATUSES = new Set(['not_started', 'attempted', 'solved', 'needs_revision']);
const VALID_EXPERIENCE_LEVELS = new Set(['beginner', 'intermediate', 'advanced']);
const DIFFICULTY_RANK = { Easy: 1, Medium: 2, Hard: 3 };

function getDb(accessToken) {
    const client = supabaseConfig.createUserSupabaseClient(accessToken);
    if (!client) throw new ServiceUnavailableError();
    return client;
}

function handleDbError(err, context = 'dsa_db') {
    if (!err) return;
    const msg = err.message || '';
    logger.warn(context, { message: msg, code: err.code });
    if (
        msg.includes('does not exist') ||
        err.code === '42P01' ||
        err.code === 'PGRST205' ||
        err.code === '23503'
    ) {
        throw new AppError(
            'DSA Academy database tables or seed catalogue are not initialized yet. Run db/migrations/003_dsa_academy.sql and 004_dsa_catalog_seed.sql on Supabase.',
            503,
            'DSA_MIGRATION_REQUIRED'
        );
    }
    throw new AppError('Unable to process DSA Academy database request.', 500, 'DATABASE_ERROR');
}

function getDateOnly(dt = new Date()) {
    return dt.toISOString().slice(0, 10);
}

function addDaysIso(now, days) {
    const d = new Date(now.getTime() + days * 86400000);
    return d.toISOString();
}

function computeNextReviewIntervalDays({ status, confidenceLevel = 3, revisionCount = 0 }) {
    if (status === 'needs_revision') return 1;
    if (status !== 'solved') return null;
    if (confidenceLevel <= 2) return 2;
    if (confidenceLevel === 3) return revisionCount > 0 ? 7 : 3;
    if (confidenceLevel === 4) return revisionCount > 0 ? 14 : 5;
    return revisionCount > 0 ? 21 : 7;
}

function summarizeProblemForList(prob, userProg = null, position = null) {
    return {
        slug: prob.slug,
        title: prob.title,
        difficulty: prob.difficulty,
        primaryTopicSlug: prob.primaryTopicSlug,
        topicSlugs: prob.topicSlugs,
        patternTag: prob.patternTag,
        platform: prob.platform,
        externalUrl: prob.externalUrl,
        linkVerified: prob.linkVerified,
        learningObjective: prob.learningObjective,
        expectedTime: prob.expectedTime,
        expectedSpace: prob.expectedSpace,
        tracks: prob.tracks,
        trackPosition: position,
        userProgress: userProg || {
            status: 'not_started',
            is_bookmarked: false,
            personal_notes: '',
            hints_used: 0,
            attempts_count: 0,
            confidence_level: 3,
            guided_step: 1,
            solved_at: null,
            last_practiced_at: null,
            next_review_at: null,
            revision_count: 0
        }
    };
}

/**
 * Pure deterministic analytics, heatmap, streak, and explainable recommendation engine.
 * Works identically for logged-in DB state or guest preview.
 */
function computeDsaAnalyticsAndRecommendations({
    topicProgressRows = [],
    problemProgressRows = [],
    historyRows = [],
    preferences = null,
    activeTrackSlug = 'complete-roadmap',
    now = new Date()
}) {
    const resolvedTrackSlug = catalog.tracksBySlug.has(activeTrackSlug) ? activeTrackSlug : 'complete-roadmap';
    const activeTrack = catalog.tracksBySlug.get(resolvedTrackSlug);

    const prefs = {
        activeTrackSlug: catalog.tracksBySlug.has(preferences?.active_track_slug)
            ? preferences.active_track_slug
            : resolvedTrackSlug,
        experienceLevel: VALID_EXPERIENCE_LEVELS.has(preferences?.experience_level)
            ? preferences.experience_level
            : 'beginner',
        dailyProblemTarget: Number.isFinite(preferences?.daily_problem_target) ? preferences.daily_problem_target : 2,
        dailyMinutesTarget: Number.isFinite(preferences?.daily_minutes_target) ? preferences.daily_minutes_target : 60,
        weeklyGoalProblems: Number.isFinite(preferences?.weekly_goal_problems) ? preferences.weekly_goal_problems : 12
    };

    const topicProgressMap = new Map();
    for (const row of topicProgressRows) {
        if (row && row.topic_slug) topicProgressMap.set(row.topic_slug, row);
    }

    const problemProgressMap = new Map();
    for (const row of problemProgressRows) {
        if (row && row.problem_slug) problemProgressMap.set(row.problem_slug, row);
    }

    // 1. Track-scoped vs Global Problem Statistics
    const activeTrackSlugSet = new Set(activeTrack.problemSlugs);
    const difficultyStats = {
        Easy: { total: 0, solved: 0, attempted: 0, needsRevision: 0 },
        Medium: { total: 0, solved: 0, attempted: 0, needsRevision: 0 },
        Hard: { total: 0, solved: 0, attempted: 0, needsRevision: 0 }
    };
    const globalDifficultyStats = {
        Easy: { total: 0, solved: 0 },
        Medium: { total: 0, solved: 0 },
        Hard: { total: 0, solved: 0 }
    };

    let trackSolved = 0;
    let trackAttempted = 0;
    let trackNeedsRevision = 0;
    let totalGlobalSolved = 0;
    let totalBookmarked = 0;

    for (const prob of catalog.PROBLEMS) {
        const up = problemProgressMap.get(prob.slug);
        const st = up?.status || 'not_started';
        if (up?.is_bookmarked) totalBookmarked++;
        globalDifficultyStats[prob.difficulty].total++;
        if (st === 'solved') {
            totalGlobalSolved++;
            globalDifficultyStats[prob.difficulty].solved++;
        }

        if (activeTrackSlugSet.has(prob.slug)) {
            difficultyStats[prob.difficulty].total++;
            if (st === 'solved') {
                trackSolved++;
                difficultyStats[prob.difficulty].solved++;
            } else if (st === 'attempted') {
                trackAttempted++;
                difficultyStats[prob.difficulty].attempted++;
            } else if (st === 'needs_revision') {
                trackNeedsRevision++;
                difficultyStats[prob.difficulty].needsRevision++;
            }
        }
    }

    // 2. Topic-level Completion, Prerequisite Readiness & Weakness Profiling
    let completedTopicsCount = 0;
    let inProgressTopicsCount = 0;
    const topicSummaries = [];
    const weakTopics = [];

    for (const topic of catalog.TOPICS) {
        const tp = topicProgressMap.get(topic.slug);
        const topicProblems = catalog.PROBLEMS.filter(p => p.primaryTopicSlug === topic.slug);
        let solvedInTopic = 0;
        let attemptedInTopic = 0;
        let needsRevInTopic = 0;
        let solvedEasy = 0;
        let solvedMedHard = 0;

        for (const pr of topicProblems) {
            const pSt = problemProgressMap.get(pr.slug)?.status || 'not_started';
            if (pSt === 'solved') {
                solvedInTopic++;
                if (pr.difficulty === 'Easy') solvedEasy++;
                else solvedMedHard++;
            } else if (pSt === 'attempted') {
                attemptedInTopic++;
            } else if (pSt === 'needs_revision') {
                needsRevInTopic++;
            }
        }

        const missingPrerequisites = (topic.prerequisites || []).filter(preSlug => {
            const preTp = topicProgressMap.get(preSlug);
            return !(preTp && (preTp.lesson_completed || preTp.status === 'completed'));
        });

        const totalUnits = Math.max(1, topicProblems.length + 1); // +1 for concept lesson
        const completedUnits = solvedInTopic + ((tp?.lesson_completed || tp?.status === 'completed') ? 1 : 0);
        const completionPct = Math.round((completedUnits / totalUnits) * 100);

        const effectiveStatus = tp?.status || (completedUnits > 0 ? 'in_progress' : 'not_started');
        if (effectiveStatus === 'completed') completedTopicsCount++;
        else if (effectiveStatus === 'in_progress' || effectiveStatus === 'needs_revision' || completedUnits > 0) inProgressTopicsCount++;

        const summary = {
            slug: topic.slug,
            phase: topic.phase,
            phaseTitle: topic.phaseTitle,
            sortOrder: topic.sortOrder,
            title: topic.title,
            level: topic.level,
            estimatedHours: topic.estimatedHours,
            summary: topic.summary,
            prerequisites: topic.prerequisites,
            missingPrerequisites,
            prerequisitesSatisfied: missingPrerequisites.length === 0,
            dsaLabPath: topic.dsaLabPath,
            dsaLabLabel: topic.dsaLabLabel,
            visualType: topic.visualType,
            problemCount: topicProblems.length,
            solvedCount: solvedInTopic,
            attemptedCount: attemptedInTopic,
            needsRevisionCount: needsRevInTopic,
            completionPct,
            userProgress: tp || {
                status: 'not_started',
                lesson_completed: false,
                revision_count: 0,
                last_studied_at: null,
                next_review_at: null,
                personal_notes: ''
            }
        };
        topicSummaries.push(summary);

        if (attemptedInTopic + needsRevInTopic >= 1 || effectiveStatus === 'needs_revision') {
            weakTopics.push({
                topicSlug: topic.slug,
                title: topic.title,
                phase: topic.phase,
                struggleCount: attemptedInTopic + needsRevInTopic,
                missingPrerequisites,
                solvedEasy,
                solvedMedHard,
                dsaLabPath: topic.dsaLabPath,
                reason: attemptedInTopic + needsRevInTopic >= 2
                    ? `${attemptedInTopic} attempted & ${needsRevInTopic} flagged for revision in ${topic.title}.`
                    : (effectiveStatus === 'needs_revision'
                        ? `Topic marked Needs Revision.`
                        : `${attemptedInTopic + needsRevInTopic} unresolved problem(s) in ${topic.title}.`)
            });
        }
    }

    // 3. Daily Practice Heatmap (84 days = 12 weeks) & Streaks
    const activityCountsByDate = new Map();
    const solvedByDate = new Map();
    const minutesByDate = new Map();

    for (const ev of historyRows) {
        const dt = String(ev.practice_date || ev.created_at || '').slice(0, 10);
        if (!/^\d{4}-\d{2}-\d{2}$/.test(dt)) continue;
        activityCountsByDate.set(dt, (activityCountsByDate.get(dt) || 0) + 1);
        minutesByDate.set(dt, (minutesByDate.get(dt) || 0) + (ev.minutes_spent || 15));
        if (ev.activity_type === 'problem_solved') {
            solvedByDate.set(dt, (solvedByDate.get(dt) || 0) + 1);
        }
    }

    const todayStr = getDateOnly(now);
    const heatmap = [];
    for (let offset = 83; offset >= 0; offset--) {
        const dStr = getDateOnly(new Date(now.getTime() - offset * 86400000));
        const count = activityCountsByDate.get(dStr) || 0;
        heatmap.push({
            date: dStr,
            count,
            solved: solvedByDate.get(dStr) || 0,
            minutes: minutesByDate.get(dStr) || 0,
            intensity: count === 0 ? 0 : count === 1 ? 1 : count <= 3 ? 2 : count <= 5 ? 3 : 4
        });
    }

    let currentStreak = 0;
    let longestStreak = 0;
    let runningStreak = 0;
    for (const day of heatmap) {
        if (day.count > 0) {
            runningStreak++;
            if (runningStreak > longestStreak) longestStreak = runningStreak;
        } else {
            runningStreak = 0;
        }
    }
    // Current streak counts backwards ending today or yesterday
    let checkCursor = (activityCountsByDate.get(todayStr) || 0) > 0 ? 0 : 1;
    while (checkCursor < 365) {
        const dStr = getDateOnly(new Date(now.getTime() - checkCursor * 86400000));
        if ((activityCountsByDate.get(dStr) || 0) > 0) {
            currentStreak++;
            checkCursor++;
        } else {
            break;
        }
    }

    let weeklyProblemsPracticed = 0;
    for (let offset = 0; offset < 7; offset++) {
        const dStr = getDateOnly(new Date(now.getTime() - offset * 86400000));
        weeklyProblemsPracticed += solvedByDate.get(dStr) || 0;
    }

    // 4. Spaced Revision Queue (Explainable)
    const nowMs = now.getTime();
    const revisionQueue = [];
    for (const prob of catalog.PROBLEMS) {
        const up = problemProgressMap.get(prob.slug);
        if (!up) continue;
        const isFlagged = up.status === 'needs_revision';
        const isDue = up.next_review_at && new Date(up.next_review_at).getTime() <= nowMs;
        const staleSolved = up.status === 'solved' && up.solved_at &&
            (nowMs - new Date(up.solved_at).getTime()) > 7 * 86400000 &&
            (up.revision_count || 0) === 0;

        if (isFlagged || isDue || staleSolved) {
            let reason = 'Scheduled spaced revision check';
            let urgency = 2;
            if (isFlagged) {
                reason = 'Marked "Needs Revision" by you — revisit hints & re-derive optimal approach.';
                urgency = 1;
            } else if (isDue) {
                reason = 'Spaced-repetition review date arrived — confirm pattern recall without hints.';
                urgency = 2;
            } else if (staleSolved) {
                reason = 'Solved 7+ days ago with 0 revisions yet — quick pattern retention check.';
                urgency = 3;
            }
            revisionQueue.push({
                type: 'problem',
                slug: prob.slug,
                title: prob.title,
                difficulty: prob.difficulty,
                primaryTopicSlug: prob.primaryTopicSlug,
                patternTag: prob.patternTag,
                externalUrl: prob.externalUrl,
                platform: prob.platform,
                status: up.status,
                confidenceLevel: up.confidence_level || 3,
                lastPracticedAt: up.last_practiced_at,
                nextReviewAt: up.next_review_at,
                urgency,
                reason
            });
        }
    }
    for (const tp of topicSummaries) {
        const dueTopicRev = tp.userProgress.next_review_at && new Date(tp.userProgress.next_review_at).getTime() <= nowMs;
        const staleTopic = tp.userProgress.status === 'completed' && tp.userProgress.last_studied_at &&
            (nowMs - new Date(tp.userProgress.last_studied_at).getTime()) > 10 * 86400000 &&
            (tp.userProgress.revision_count || 0) === 0;
        if (tp.userProgress.status === 'needs_revision' || dueTopicRev || staleTopic) {
            revisionQueue.push({
                type: 'topic',
                slug: tp.slug,
                title: tp.title,
                phase: tp.phase,
                urgency: tp.userProgress.status === 'needs_revision' ? 1 : 3,
                reason: tp.userProgress.status === 'needs_revision'
                    ? `Topic "${tp.title}" flagged for revision — review its concept lesson & revision checkpoint.`
                    : `Completed "${tp.title}" over 10 days ago without a revision checkpoint.`
            });
        }
    }
    revisionQueue.sort((a, b) => a.urgency - b.urgency);

    // 5. Explainable Smart Recommendations Engine
    const recommendations = [];
    const seenRecKeys = new Set();
    const pushRec = (rec) => {
        const key = `${rec.targetType}:${rec.targetSlug}`;
        if (!seenRecKeys.has(key)) {
            seenRecKeys.add(key);
            recommendations.push(rec);
        }
    };

    // Rule A: Missing prerequisite remediation when struggling on downstream topic
    for (const wk of weakTopics) {
        if (wk.missingPrerequisites.length > 0) {
            const preSlug = wk.missingPrerequisites[0];
            const preTopic = catalog.topicsBySlug.get(preSlug);
            if (preTopic) {
                pushRec({
                    id: `prereq-${preSlug}`,
                    priority: 1,
                    category: 'Prerequisite Gap',
                    targetType: 'topic',
                    targetSlug: preSlug,
                    title: `Complete Prerequisite: ${preTopic.title}`,
                    badge: `Unlocks ${wk.title}`,
                    dsaLabPath: preTopic.dsaLabPath || '',
                    reason: `You started or struggled in ${wk.title}, which builds directly on ${preTopic.title}. Studying this foundation removes common confusion first.`
                });
            }
        }
    }

    // Rule B: Repeated struggle in a topic (>= 2 attempted / needs_revision) -> Recommend Concept Lesson + Easier Warm-up
    const heavyStruggles = weakTopics.filter(w => w.struggleCount >= 2);
    for (const wk of heavyStruggles) {
        const tObj = catalog.topicsBySlug.get(wk.topicSlug);
        if (tObj) {
            pushRec({
                id: `lesson-review-${wk.topicSlug}`,
                priority: 2,
                category: 'Pattern Reinforcement',
                targetType: 'topic',
                targetSlug: wk.topicSlug,
                title: `Review Pattern Lesson: ${tObj.title}`,
                badge: tObj.dsaLabPath ? 'Includes DSA Lab Visual' : 'Concept Deep-Dive',
                dsaLabPath: tObj.dsaLabPath || '',
                reason: `You have ${wk.struggleCount} problems marked Attempted or Needs Revision in ${tObj.title}. Review the intuition, common mistakes, and visual dry run before retrying.`
            });
        }
    }

    // Rule C: High-priority Revision Queue item
    if (revisionQueue.length > 0) {
        const topRev = revisionQueue[0];
        pushRec({
            id: `rev-${topRev.type}-${topRev.slug}`,
            priority: 3,
            category: 'Spaced Revision',
            targetType: topRev.type,
            targetSlug: topRev.slug,
            title: `Revise: ${topRev.title}`,
            badge: topRev.difficulty || `Phase ${topRev.phase}`,
            reason: topRev.reason
        });
    }

    // Rule D: Difficulty progression & Related pattern reinforcement from active track
    const activeProblemsOrdered = activeTrack.problemSlugs.map(slug => catalog.problemsBySlug.get(slug)).filter(Boolean);
    const unsolvedActive = activeProblemsOrdered.filter(pr => (problemProgressMap.get(pr.slug)?.status || 'not_started') !== 'solved');

    // Look for recently solved problem -> suggest unsolved related reinforcement OR step up Easy -> Medium
    const solvedRecent = problemProgressRows
        .filter(r => r.status === 'solved' && r.solved_at)
        .sort((a, b) => new Date(b.solved_at).getTime() - new Date(a.solved_at).getTime())[0];

    if (solvedRecent) {
        const srcProb = catalog.problemsBySlug.get(solvedRecent.problem_slug);
        if (srcProb) {
            const topicPeers = unsolvedActive.filter(p => p.primaryTopicSlug === srcProb.primaryTopicSlug);
            const easySolvedHere = catalog.PROBLEMS
                .filter(p => p.primaryTopicSlug === srcProb.primaryTopicSlug && p.difficulty === 'Easy' && problemProgressMap.get(p.slug)?.status === 'solved')
                .length;

            if (easySolvedHere >= 2) {
                const nextMed = topicPeers.find(p => p.difficulty === 'Medium');
                if (nextMed) {
                    pushRec({
                        id: `stepup-${nextMed.slug}`,
                        priority: 4,
                        category: 'Level Up (Easy -> Medium)',
                        targetType: 'problem',
                        targetSlug: nextMed.slug,
                        title: nextMed.title,
                        badge: `${nextMed.difficulty} • ${nextMed.patternTag}`,
                        reason: `You already solved ${easySolvedHere} Easy problems in ${catalog.topicsBySlug.get(srcProb.primaryTopicSlug)?.title}. Stepping up to "${nextMed.title}" builds medium interview fluency cleanly.`
                    });
                }
            }

            const relSlug = (srcProb.relatedSlugs || []).find(rs => (problemProgressMap.get(rs)?.status || 'not_started') !== 'solved');
            if (relSlug && catalog.problemsBySlug.has(relSlug)) {
                const relProb = catalog.problemsBySlug.get(relSlug);
                pushRec({
                    id: `related-${relSlug}`,
                    priority: 5,
                    category: 'Related Pattern Follow-Up',
                    targetType: 'problem',
                    targetSlug: relSlug,
                    title: relProb.title,
                    badge: `${relProb.difficulty} • ${relProb.patternTag}`,
                    reason: `Directly reinforces the "${srcProb.patternTag}" approach you recently practiced in "${srcProb.title}".`
                });
            }
        }
    }

    // Rule E: Continue Learning (next incomplete lesson with satisfied prerequisites, then next unsolved problem in active track)
    let continueTarget = null;
    const nextTopicCandidate = topicSummaries.find(tp =>
        tp.userProgress.status !== 'completed' &&
        !tp.userProgress.lesson_completed &&
        tp.prerequisitesSatisfied
    ) || topicSummaries.find(tp => tp.userProgress.status !== 'completed');

    if (nextTopicCandidate) {
        continueTarget = {
            targetType: 'topic',
            slug: nextTopicCandidate.slug,
            title: nextTopicCandidate.title,
            phase: nextTopicCandidate.phase,
            phaseTitle: nextTopicCandidate.phaseTitle,
            reason: `Next logical milestone in your curriculum sequence (${nextTopicCandidate.solvedCount}/${nextTopicCandidate.problemCount} problems solved).`
        };
        pushRec({
            id: `next-lesson-${nextTopicCandidate.slug}`,
            priority: 6,
            category: 'Continue Roadmap',
            targetType: 'topic',
            targetSlug: nextTopicCandidate.slug,
            title: nextTopicCandidate.title,
            badge: `Phase ${nextTopicCandidate.phase}`,
            dsaLabPath: nextTopicCandidate.dsaLabPath || '',
            reason: continueTarget.reason
        });
    }

    const nextProblem = unsolvedActive.find(p => {
        if (prefs.experienceLevel === 'beginner' && totalGlobalSolved < 8) {
            return p.difficulty === 'Easy';
        }
        return true;
    }) || unsolvedActive[0] || null;

    if (nextProblem) {
        pushRec({
            id: `next-prob-${nextProblem.slug}`,
            priority: 7,
            category: 'Recommended Next Problem',
            targetType: 'problem',
            targetSlug: nextProblem.slug,
            title: nextProblem.title,
            badge: `${nextProblem.difficulty} • ${nextProblem.platform}`,
            reason: `Next unsolved problem in "${activeTrack.title}" (${catalog.topicsBySlug.get(nextProblem.primaryTopicSlug)?.title || nextProblem.patternTag}).`
        });
    }

    recommendations.sort((a, b) => a.priority - b.priority);

    // 6. Time-Based Study Plan Breakdown
    const revMins = Math.min(20, Math.round(prefs.dailyMinutesTarget * 0.25));
    const conceptMins = Math.round(prefs.dailyMinutesTarget * 0.25);
    const practiceMins = Math.max(15, prefs.dailyMinutesTarget - revMins - conceptMins);

    const studyPlan = {
        dailyProblemTarget: prefs.dailyProblemTarget,
        dailyMinutesTarget: prefs.dailyMinutesTarget,
        weeklyGoalProblems: prefs.weeklyGoalProblems,
        todaySolvedCount: solvedByDate.get(todayStr) || 0,
        weeklySolvedCount: weeklyProblemsPracticed,
        sessions: [
            {
                step: 1,
                label: 'Spaced Revision Check',
                minutes: revMins,
                detail: revisionQueue.length > 0
                    ? `Review "${revisionQueue[0].title}" without looking at hints.`
                    : 'Quickly dry-run 1 previously solved pattern from memory.'
            },
            {
                step: 2,
                label: 'Concept & Visual Dry Run',
                minutes: conceptMins,
                detail: continueTarget
                    ? `Study "${continueTarget.title}" & explore its Visual DSA Lab animation.`
                    : 'Read an upcoming Phase concept note.'
            },
            {
                step: 3,
                label: 'Guided Practice',
                minutes: practiceMins,
                detail: `Complete ${prefs.dailyProblemTarget} problem(s) in "${activeTrack.shortTitle}" using the 9-step framework.`
            }
        ]
    };

    const totalTrackCount = activeTrack.problemSlugs.length;
    const trackCompletionPct = totalTrackCount > 0 ? Math.round((trackSolved / totalTrackCount) * 100) : 0;

    return {
        activeTrack: {
            slug: activeTrack.slug,
            title: activeTrack.title,
            shortTitle: activeTrack.shortTitle,
            subtitle: activeTrack.subtitle,
            targetAudience: activeTrack.targetAudience,
            badge: activeTrack.badge,
            sourceNote: activeTrack.sourceNote,
            totalProblems: totalTrackCount
        },
        preferences: prefs,
        summary: {
            totalTopics: catalog.TOPICS.length,
            completedTopics: completedTopicsCount,
            inProgressTopics: inProgressTopicsCount,
            totalCatalogProblems: catalog.PROBLEMS.length,
            totalGlobalSolved,
            totalBookmarked,
            activeTrackTotal: totalTrackCount,
            activeTrackSolved: trackSolved,
            activeTrackAttempted: trackAttempted,
            activeTrackNeedsRevision: trackNeedsRevision,
            activeTrackCompletionPct: trackCompletionPct,
            difficultyStats,
            globalDifficultyStats,
            currentStreak,
            longestStreak,
            todaySolvedCount: solvedByDate.get(todayStr) || 0,
            weeklySolvedCount: weeklyProblemsPracticed
        },
        continueLearning: continueTarget,
        recommendedNextProblem: nextProblem ? summarizeProblemForList(nextProblem, problemProgressMap.get(nextProblem.slug)) : null,
        recommendations: recommendations.slice(0, 6),
        revisionQueue: revisionQueue.slice(0, 12),
        weakTopics: weakTopics.slice(0, 8),
        studyPlan,
        heatmap,
        topicSummaries
    };
}

async function fetchUserDsaState(userId, accessToken) {
    if (!userId || !accessToken) {
        return {
            topicProgressRows: [],
            problemProgressRows: [],
            historyRows: [],
            preferences: null,
            migrationMissing: false
        };
    }

    const db = getDb(accessToken);
    const ninetyDaysAgo = new Date(Date.now() - 90 * 86400000).toISOString().slice(0, 10);

    const [tpRes, ppRes, histRes, prefRes] = await Promise.all([
        db.from('dsa_user_topic_progress').select('*').eq('user_id', userId),
        db.from('dsa_user_problem_progress').select('*').eq('user_id', userId),
        db.from('dsa_user_practice_history').select('*').eq('user_id', userId).gte('practice_date', ninetyDaysAgo).order('created_at', { ascending: false }),
        db.from('dsa_user_preferences').select('*').eq('user_id', userId).maybeSingle()
    ]);

    if (tpRes.error) handleDbError(tpRes.error, 'dsa_topic_progress_read');
    if (ppRes.error) handleDbError(ppRes.error, 'dsa_problem_progress_read');
    if (histRes.error) handleDbError(histRes.error, 'dsa_history_read');
    if (prefRes.error) handleDbError(prefRes.error, 'dsa_preferences_read');

    return {
        topicProgressRows: tpRes.data || [],
        problemProgressRows: ppRes.data || [],
        historyRows: histRes.data || [],
        preferences: prefRes.data || null,
        migrationMissing: false
    };
}

async function getOverview({ userId = null, accessToken = null, trackSlug = '', phase = '', difficulty = '', q = '', statusFilter = '', bookmarkedOnly = false } = {}) {
    const userState = await fetchUserDsaState(userId, accessToken);
    const preferredTrack = trackSlug || userState.preferences?.active_track_slug || 'complete-roadmap';
    const resolvedTrackSlug = catalog.tracksBySlug.has(preferredTrack) ? preferredTrack : 'complete-roadmap';

    const analytics = computeDsaAnalyticsAndRecommendations({
        ...userState,
        activeTrackSlug: resolvedTrackSlug
    });

    const problemProgMap = new Map(userState.problemProgressRows.map(r => [r.problem_slug, r]));
    const track = catalog.tracksBySlug.get(resolvedTrackSlug);

    let orderedProblems = track.problemSlugs
        .map((slug, idx) => summarizeProblemForList(catalog.problemsBySlug.get(slug), problemProgMap.get(slug), idx + 1))
        .filter(Boolean);

    if (resolvedTrackSlug === 'topic-wise') {
        orderedProblems.sort((a, b) => {
            const ta = catalog.topicsBySlug.get(a.primaryTopicSlug)?.sortOrder || 99;
            const tb = catalog.topicsBySlug.get(b.primaryTopicSlug)?.sortOrder || 99;
            if (ta !== tb) return ta - tb;
            const da = DIFFICULTY_RANK[a.difficulty] || 9;
            const db = DIFFICULTY_RANK[b.difficulty] || 9;
            if (da !== db) return da - db;
            return a.title.localeCompare(b.title);
        });
    }

    if (phase !== '' && phase !== null && phase !== undefined) {
        const pNum = parseInt(phase, 10);
        if (Number.isFinite(pNum) && pNum >= 0 && pNum <= 4) {
            const phaseTopics = new Set(catalog.TOPICS.filter(t => t.phase === pNum).map(t => t.slug));
            orderedProblems = orderedProblems.filter(p => phaseTopics.has(p.primaryTopicSlug));
        }
    }

    if (difficulty && ['Easy', 'Medium', 'Hard'].includes(difficulty)) {
        orderedProblems = orderedProblems.filter(p => p.difficulty === difficulty);
    }

    if (statusFilter && VALID_PROBLEM_STATUSES.has(statusFilter)) {
        orderedProblems = orderedProblems.filter(p => (p.userProgress?.status || 'not_started') === statusFilter);
    }

    if (bookmarkedOnly) {
        orderedProblems = orderedProblems.filter(p => Boolean(p.userProgress?.is_bookmarked));
    }

    if (q) {
        const search = sanitizeString(q, 100).toLowerCase();
        orderedProblems = orderedProblems.filter(p =>
            p.title.toLowerCase().includes(search) ||
            p.patternTag.toLowerCase().includes(search) ||
            p.primaryTopicSlug.toLowerCase().includes(search)
        );
    }

    const tracksList = catalog.TRACKS.map(tr => {
        const slugSet = new Set(tr.problemSlugs);
        const solvedInTr = userState.problemProgressRows.filter(r => r.status === 'solved' && slugSet.has(r.problem_slug)).length;
        return {
            slug: tr.slug,
            title: tr.title,
            shortTitle: tr.shortTitle,
            subtitle: tr.subtitle,
            targetAudience: tr.targetAudience,
            badge: tr.badge,
            sourceNote: tr.sourceNote,
            sortOrder: tr.sortOrder,
            totalProblems: tr.problemSlugs.length,
            solvedCount: solvedInTr,
            completionPct: tr.problemSlugs.length > 0 ? Math.round((solvedInTr / tr.problemSlugs.length) * 100) : 0
        };
    });

    return {
        success: true,
        authenticated: Boolean(userId),
        phases: catalog.PHASES,
        tracks: tracksList,
        ...analytics,
        problems: orderedProblems
    };
}

async function getTopicDetail({ slug, userId = null, accessToken = null }) {
    const cleanSlug = sanitizeString(slug, 100);
    const topic = catalog.topicsBySlug.get(cleanSlug);
    if (!topic) throw new NotFoundError('DSA topic not found.');

    const userState = await fetchUserDsaState(userId, accessToken);
    const topicProgMap = new Map(userState.topicProgressRows.map(r => [r.topic_slug, r]));
    const probProgMap = new Map(userState.problemProgressRows.map(r => [r.problem_slug, r]));

    const prerequisiteDetails = (topic.prerequisites || []).map(preSlug => {
        const pre = catalog.topicsBySlug.get(preSlug);
        const tp = topicProgMap.get(preSlug);
        return {
            slug: preSlug,
            title: pre ? pre.title : preSlug,
            phase: pre ? pre.phase : 0,
            completed: Boolean(tp && (tp.lesson_completed || tp.status === 'completed'))
        };
    });

    const unlockedTopics = catalog.TOPICS
        .filter(t => (t.prerequisites || []).includes(topic.slug))
        .map(t => ({ slug: t.slug, title: t.title, phase: t.phase }));

    const problems = catalog.PROBLEMS
        .filter(p => p.topicSlugs.includes(topic.slug))
        .sort((a, b) => {
            const primDiff = (a.primaryTopicSlug === topic.slug ? 0 : 1) - (b.primaryTopicSlug === topic.slug ? 0 : 1);
            if (primDiff !== 0) return primDiff;
            const dDiff = (DIFFICULTY_RANK[a.difficulty] || 9) - (DIFFICULTY_RANK[b.difficulty] || 9);
            if (dDiff !== 0) return dDiff;
            return a.sortOrder - b.sortOrder;
        })
        .map(p => summarizeProblemForList(p, probProgMap.get(p.slug)));

    const solvedCount = problems.filter(p => p.userProgress.status === 'solved').length;

    return {
        success: true,
        authenticated: Boolean(userId),
        topic: {
            slug: topic.slug,
            phase: topic.phase,
            phaseTitle: topic.phaseTitle,
            sortOrder: topic.sortOrder,
            title: topic.title,
            level: topic.level,
            estimatedHours: topic.estimatedHours,
            summary: topic.summary,
            learningObjectives: topic.learningObjectives,
            completionCriteria: topic.completionCriteria,
            revisionCheckpoint: topic.revisionCheckpoint,
            dsaLabPath: topic.dsaLabPath,
            dsaLabLabel: topic.dsaLabLabel,
            visualType: topic.visualType,
            prerequisites: prerequisiteDetails,
            unlocks: unlockedTopics,
            lesson: topic.lesson,
            solvedCount,
            problemCount: problems.length,
            userProgress: topicProgMap.get(topic.slug) || {
                status: 'not_started',
                lesson_completed: false,
                revision_count: 0,
                last_studied_at: null,
                next_review_at: null,
                personal_notes: ''
            }
        },
        problems
    };
}

async function getProblemDetail({ slug, userId = null, accessToken = null }) {
    const cleanSlug = sanitizeString(slug, 120);
    const problem = catalog.problemsBySlug.get(cleanSlug);
    if (!problem) throw new NotFoundError('Coding problem not found.');

    const userState = await fetchUserDsaState(userId, accessToken);
    const probProgMap = new Map(userState.problemProgressRows.map(r => [r.problem_slug, r]));
    const topic = catalog.topicsBySlug.get(problem.primaryTopicSlug);

    const relatedProblems = (problem.relatedSlugs || [])
        .map(rs => catalog.problemsBySlug.get(rs))
        .filter(Boolean)
        .map(rp => summarizeProblemForList(rp, probProgMap.get(rp.slug)));

    const guidedWorkflow = [
        { step: 1, title: 'Understand the Problem & Constraints', prompt: 'Restate input -> output clearly and check whether constraints allow O(N^2), require O(N log N), or demand O(N).' },
        { step: 2, title: 'Identify Input, Output & Edge Cases', prompt: 'List boundary cases (empty input, size 1, duplicates, negative numbers, integer overflow).' },
        { step: 3, title: 'Design a Brute-Force Solution First', prompt: 'Articulate a clear baseline approach even if slow so correctness invariants stay anchored.' },
        { step: 4, title: 'Analyze Baseline Complexity', prompt: 'Pinpoint which nested loop or repeated work pushes brute-force over time limits.' },
        { step: 5, title: 'Identify the Pattern / Data Structure', prompt: `Ask whether "${problem.patternTag}" removes redundant checks or state recomputation.` },
        { step: 6, title: 'Optimize the Approach', prompt: `Target ${problem.expectedTime} time and ${problem.expectedSpace} auxiliary space.` },
        { step: 7, title: 'Dry-Run With a Trace Table', prompt: 'Hand-trace variables on the sample input before writing full code.' },
        { step: 8, title: `Implement Independently on ${problem.platform}`, prompt: `Open ${problem.platform}, write clean code without reading external solutions first, and pass all edge test cases.` },
        { step: 9, title: 'Record Status, Notes & Revision Schedule', prompt: 'Log your result, save key takeaways in personal notes, and flag for spaced revision if hints were needed.' }
    ];

    return {
        success: true,
        authenticated: Boolean(userId),
        problem: {
            ...problem,
            primaryTopicTitle: topic ? topic.title : problem.primaryTopicSlug,
            dsaLabPath: topic ? topic.dsaLabPath : '',
            dsaLabLabel: topic ? topic.dsaLabLabel : '',
            guidedWorkflow,
            relatedProblems,
            userProgress: probProgMap.get(problem.slug) || {
                status: 'not_started',
                is_bookmarked: false,
                personal_notes: '',
                hints_used: 0,
                attempts_count: 0,
                confidence_level: 3,
                guided_step: 1,
                solved_at: null,
                last_practiced_at: null,
                next_review_at: null,
                revision_count: 0
            }
        }
    };
}

async function getRecommendations({ userId, accessToken }) {
    const userState = await fetchUserDsaState(userId, accessToken);
    const activeTrackSlug = userState.preferences?.active_track_slug || 'complete-roadmap';
    const analytics = computeDsaAnalyticsAndRecommendations({
        ...userState,
        activeTrackSlug
    });
    return {
        success: true,
        summary: analytics.summary,
        continueLearning: analytics.continueLearning,
        recommendedNextProblem: analytics.recommendedNextProblem,
        recommendations: analytics.recommendations,
        revisionQueue: analytics.revisionQueue,
        weakTopics: analytics.weakTopics,
        studyPlan: analytics.studyPlan
    };
}

async function updateTopicProgress({ userId, accessToken, slug, payload = {} }) {
    const cleanSlug = sanitizeString(slug, 100);
    if (!catalog.topicsBySlug.has(cleanSlug)) throw new NotFoundError('DSA topic not found.');

    const db = getDb(accessToken);
    const { data: existing, error: fetchErr } = await db
        .from('dsa_user_topic_progress')
        .select('*')
        .eq('user_id', userId)
        .eq('topic_slug', cleanSlug)
        .maybeSingle();
    if (fetchErr) handleDbError(fetchErr, 'dsa_topic_progress_lookup');

    const now = new Date();
    const nowIso = now.toISOString();
    const nextStatus = payload.status !== undefined ? sanitizeString(payload.status, 30) : (existing?.status || 'in_progress');
    if (!VALID_TOPIC_STATUSES.has(nextStatus)) {
        throw new ValidationError('Invalid topic progress status.');
    }

    const lessonCompleted = payload.lesson_completed !== undefined
        ? Boolean(payload.lesson_completed)
        : (nextStatus === 'completed' ? true : Boolean(existing?.lesson_completed));

    const revisionCount = payload.mark_revised
        ? (existing?.revision_count || 0) + 1
        : (existing?.revision_count || 0);

    const personalNotes = payload.personal_notes !== undefined
        ? sanitizeString(payload.personal_notes, 4000)
        : (existing?.personal_notes || '');

    let nextReviewAt = existing?.next_review_at || null;
    if (nextStatus === 'needs_revision') {
        nextReviewAt = addDaysIso(now, 1);
    } else if (nextStatus === 'completed' || payload.mark_revised) {
        nextReviewAt = addDaysIso(now, revisionCount > 0 ? 14 : 7);
    }

    const record = {
        user_id: userId,
        topic_slug: cleanSlug,
        status: nextStatus,
        lesson_completed: lessonCompleted,
        revision_count: revisionCount,
        last_studied_at: nowIso,
        next_review_at: nextReviewAt,
        personal_notes: personalNotes
    };

    let saved;
    if (existing) {
        const { data, error } = await db
            .from('dsa_user_topic_progress')
            .update(record)
            .eq('id', existing.id)
            .eq('user_id', userId)
            .select()
            .single();
        if (error) handleDbError(error, 'dsa_topic_progress_update');
        saved = data;
    } else {
        const { data, error } = await db
            .from('dsa_user_topic_progress')
            .insert([record])
            .select()
            .single();
        if (error) handleDbError(error, 'dsa_topic_progress_insert');
        saved = data;
    }

    if ((lessonCompleted && !existing?.lesson_completed) || payload.mark_revised) {
        const actType = payload.mark_revised ? 'problem_revised' : 'lesson_completed';
        const { error: hErr } = await db.from('dsa_user_practice_history').insert([{
            user_id: userId,
            topic_slug: cleanSlug,
            activity_type: actType,
            practice_date: getDateOnly(now),
            minutes_spent: 25,
            notes: payload.mark_revised ? `Revised concept: ${cleanSlug}` : `Completed lesson: ${cleanSlug}`
        }]);
        if (hErr) handleDbError(hErr, 'dsa_topic_history_insert');
    }

    return { success: true, item: saved };
}

async function updateProblemProgress({ userId, accessToken, slug, payload = {} }) {
    const cleanSlug = sanitizeString(slug, 120);
    const problem = catalog.problemsBySlug.get(cleanSlug);
    if (!problem) throw new NotFoundError('Coding problem not found.');

    const db = getDb(accessToken);
    const { data: existing, error: fetchErr } = await db
        .from('dsa_user_problem_progress')
        .select('*')
        .eq('user_id', userId)
        .eq('problem_slug', cleanSlug)
        .maybeSingle();
    if (fetchErr) handleDbError(fetchErr, 'dsa_problem_progress_lookup');

    const now = new Date();
    const nowIso = now.toISOString();

    const prevStatus = existing?.status || 'not_started';
    const nextStatus = payload.status !== undefined ? sanitizeString(payload.status, 30) : prevStatus;
    if (!VALID_PROBLEM_STATUSES.has(nextStatus)) {
        throw new ValidationError('Invalid problem status. Expected not_started, attempted, solved, or needs_revision.');
    }

    let hintsUsed = existing?.hints_used || 0;
    if (payload.hints_used !== undefined) {
        const h = parseInt(payload.hints_used, 10);
        if (!Number.isFinite(h) || h < 0 || h > 4) throw new ValidationError('hints_used must be between 0 and 4.');
        hintsUsed = Math.max(hintsUsed, h);
    }

    let confidenceLevel = existing?.confidence_level || 3;
    if (payload.confidence_level !== undefined) {
        const c = parseInt(payload.confidence_level, 10);
        if (!Number.isFinite(c) || c < 1 || c > 5) throw new ValidationError('confidence_level must be between 1 and 5.');
        confidenceLevel = c;
    }

    let guidedStep = existing?.guided_step || 1;
    if (payload.guided_step !== undefined) {
        const g = parseInt(payload.guided_step, 10);
        if (!Number.isFinite(g) || g < 1 || g > 9) throw new ValidationError('guided_step must be between 1 and 9.');
        guidedStep = g;
    }

    const isBookmarked = payload.is_bookmarked !== undefined ? Boolean(payload.is_bookmarked) : Boolean(existing?.is_bookmarked);
    const personalNotes = payload.personal_notes !== undefined ? sanitizeString(payload.personal_notes, 4000) : (existing?.personal_notes || '');

    const didPracticeStatusChange = payload.status !== undefined && payload.status !== prevStatus && nextStatus !== 'not_started';
    const attemptsCount = (existing?.attempts_count || 0) + ((didPracticeStatusChange || payload.log_attempt) ? 1 : 0);
    const revisionCount = (existing?.revision_count || 0) + (payload.mark_revised ? 1 : 0);

    const solvedAt = nextStatus === 'solved'
        ? (existing?.solved_at || nowIso)
        : (nextStatus === 'not_started' ? null : existing?.solved_at || null);

    let nextReviewAt = existing?.next_review_at || null;
    if (payload.schedule_revision_days !== undefined) {
        const d = parseInt(payload.schedule_revision_days, 10);
        if (!Number.isFinite(d) || d < 0 || d > 90) throw new ValidationError('schedule_revision_days must be 0..90.');
        nextReviewAt = d === 0 ? null : addDaysIso(now, d);
    } else if (didPracticeStatusChange || payload.mark_revised || payload.confidence_level !== undefined) {
        const interval = computeNextReviewIntervalDays({ status: nextStatus, confidenceLevel, revisionCount });
        nextReviewAt = interval ? addDaysIso(now, interval) : null;
    }

    const record = {
        user_id: userId,
        problem_slug: cleanSlug,
        status: nextStatus,
        is_bookmarked: isBookmarked,
        personal_notes: personalNotes,
        hints_used: hintsUsed,
        attempts_count: attemptsCount,
        confidence_level: confidenceLevel,
        guided_step: guidedStep,
        solved_at: solvedAt,
        last_practiced_at: nowIso,
        next_review_at: nextReviewAt,
        revision_count: revisionCount
    };

    let saved;
    if (existing) {
        const { data, error } = await db
            .from('dsa_user_problem_progress')
            .update(record)
            .eq('id', existing.id)
            .eq('user_id', userId)
            .select()
            .single();
        if (error) handleDbError(error, 'dsa_problem_progress_update');
        saved = data;
    } else {
        const { data, error } = await db
            .from('dsa_user_problem_progress')
            .insert([record])
            .select()
            .single();
        if (error) handleDbError(error, 'dsa_problem_progress_insert');
        saved = data;
    }

    // Log practice activity history whenever meaningfully practiced
    let activityType = null;
    if (payload.mark_revised) activityType = 'problem_revised';
    else if (nextStatus === 'solved' && (prevStatus !== 'solved' || payload.log_attempt)) activityType = 'problem_solved';
    else if ((nextStatus === 'attempted' || nextStatus === 'needs_revision') && didPracticeStatusChange) activityType = 'problem_attempted';
    else if (payload.log_attempt) activityType = 'guided_practice';

    if (activityType) {
        const mins = Math.min(480, Math.max(5, parseInt(payload.minutes_spent, 10) || 25));
        const { error: hErr } = await db.from('dsa_user_practice_history').insert([{
            user_id: userId,
            problem_slug: cleanSlug,
            topic_slug: problem.primaryTopicSlug,
            activity_type: activityType,
            practice_date: getDateOnly(now),
            minutes_spent: mins,
            notes: `${activityType}: ${problem.title}`
        }]);
        if (hErr) handleDbError(hErr, 'dsa_problem_history_insert');
    }

    return { success: true, item: saved };
}

async function updatePreferences({ userId, accessToken, payload = {} }) {
    const db = getDb(accessToken);
    const { data: existing, error: fetchErr } = await db
        .from('dsa_user_preferences')
        .select('*')
        .eq('user_id', userId)
        .maybeSingle();
    if (fetchErr) handleDbError(fetchErr, 'dsa_preferences_lookup');

    const activeTrackSlug = payload.active_track_slug !== undefined
        ? sanitizeString(payload.active_track_slug, 80)
        : (existing?.active_track_slug || 'complete-roadmap');
    if (!catalog.tracksBySlug.has(activeTrackSlug)) {
        throw new ValidationError('Invalid learning track selected.');
    }

    const experienceLevel = payload.experience_level !== undefined
        ? sanitizeString(payload.experience_level, 20)
        : (existing?.experience_level || 'beginner');
    if (!VALID_EXPERIENCE_LEVELS.has(experienceLevel)) {
        throw new ValidationError('experience_level must be beginner, intermediate, or advanced.');
    }

    const dailyProblemTarget = payload.daily_problem_target !== undefined
        ? parseInt(payload.daily_problem_target, 10)
        : (existing?.daily_problem_target || 2);
    if (!Number.isFinite(dailyProblemTarget) || dailyProblemTarget < 1 || dailyProblemTarget > 20) {
        throw new ValidationError('daily_problem_target must be between 1 and 20.');
    }

    const dailyMinutesTarget = payload.daily_minutes_target !== undefined
        ? parseInt(payload.daily_minutes_target, 10)
        : (existing?.daily_minutes_target || 60);
    if (!Number.isFinite(dailyMinutesTarget) || dailyMinutesTarget < 15 || dailyMinutesTarget > 480) {
        throw new ValidationError('daily_minutes_target must be between 15 and 480 minutes.');
    }

    const weeklyGoalProblems = payload.weekly_goal_problems !== undefined
        ? parseInt(payload.weekly_goal_problems, 10)
        : (existing?.weekly_goal_problems || 12);
    if (!Number.isFinite(weeklyGoalProblems) || weeklyGoalProblems < 1 || weeklyGoalProblems > 100) {
        throw new ValidationError('weekly_goal_problems must be between 1 and 100.');
    }

    const record = {
        user_id: userId,
        active_track_slug: activeTrackSlug,
        experience_level: experienceLevel,
        daily_problem_target: dailyProblemTarget,
        daily_minutes_target: dailyMinutesTarget,
        weekly_goal_problems: weeklyGoalProblems
    };

    let saved;
    if (existing) {
        const { data, error } = await db
            .from('dsa_user_preferences')
            .update(record)
            .eq('user_id', userId)
            .select()
            .single();
        if (error) handleDbError(error, 'dsa_preferences_update');
        saved = data;
    } else {
        const { data, error } = await db
            .from('dsa_user_preferences')
            .insert([record])
            .select()
            .single();
        if (error) handleDbError(error, 'dsa_preferences_insert');
        saved = data;
    }

    return { success: true, preferences: saved };
}

module.exports = {
    computeDsaAnalyticsAndRecommendations,
    getOverview,
    getTopicDetail,
    getProblemDetail,
    getRecommendations,
    updateTopicProgress,
    updateProblemProgress,
    updatePreferences
};
