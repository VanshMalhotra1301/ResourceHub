/**
 * BU Resource Hub - Study Planner & Exam Tracker Frontend Module
 * Persistent Supabase-backed frontend controller (zero localStorage domain store).
 */

(function () {
    'use strict';

    class StudyPlannerApp {
        constructor(rootEl) {
            this.root = rootEl;
            this.state = {
                activeTab: 'overview', // overview | plans | calendar | analytics
                calendarView: 'weekly', // daily | weekly | monthly
                selectedDate: new Date().toISOString().slice(0, 10),
                loading: true,
                error: null,
                errorCode: null,
                errorStatus: null,
                notifOpen: false,
                planFilterSubject: '',
                planFilterStatus: '',
                exams: [],
                plans: [],
                tasks: [],
                reminders: [],
                summary: null
            };
            this.countdownInterval = null;
        }

        escapeHtml(str) {
            if (str === null || str === undefined) return '';
            return String(str)
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;');
        }

        getSubjectsCatalog() {
            const set = new Set();
            const kb = window.CHATBOT_KB;
            if (kb && kb.semesters) {
                Object.values(kb.semesters).forEach(list => {
                    (list || []).forEach(s => { if (s.name) set.add(s.name); });
                });
            }
            if (set.size === 0) {
                ['Engineering Calculus', 'Operating Systems', 'DBMS', 'DAA (Algorithms)', 'Computer Networks', 'OOP (Java)', 'Data Structures (C++)', 'Automata / Theory of Computation', 'Intelligent Model Design'].forEach(s => set.add(s));
            }
            return Array.from(set).sort();
        }

        getAuthToken() {
            return sessionStorage.getItem('ss_token') || '';
        }

        async tryRefreshToken() {
            const refreshToken = sessionStorage.getItem('ss_refresh_token');
            if (!refreshToken) return false;
            try {
                const res = await fetch('/api/auth/refresh', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ refresh_token: refreshToken })
                });
                const json = await res.json();
                if (res.ok && json.success && json.session?.access_token) {
                    sessionStorage.setItem('ss_token', json.session.access_token);
                    if (json.session.refresh_token) {
                        sessionStorage.setItem('ss_refresh_token', json.session.refresh_token);
                    }
                    return true;
                }
            } catch (e) { /* ignored */ }
            return false;
        }

        async apiFetch(path, options = {}, retried = false) {
            const token = this.getAuthToken();
            if (!token) {
                const err = new Error('Please log in again to access your Study Planner.');
                err.code = 'NO_TOKEN';
                throw err;
            }

            const headers = {
                'Authorization': `Bearer ${token}`,
                ...(options.body ? { 'Content-Type': 'application/json' } : {}),
                ...(options.headers || {})
            };

            const res = await fetch(path, {
                method: options.method || 'GET',
                headers,
                body: options.body ? JSON.stringify(options.body) : undefined
            });

            if (res.status === 401 && !retried) {
                const refreshed = await this.tryRefreshToken();
                if (refreshed) {
                    return this.apiFetch(path, options, true);
                }
            }

            const data = await res.json().catch(() => ({}));
            if (!res.ok || data.success === false) {
                const err = new Error(data.error || `Request failed (${res.status})`);
                err.code = data.code || `HTTP_${res.status}`;
                err.status = res.status;
                throw err;
            }
            return data;
        }

        showToast(message, type = 'success') {
            document.querySelectorAll('.planner-toast').forEach(t => t.remove());
            const toast = document.createElement('div');
            toast.className = 'planner-toast';
            if (type === 'error') {
                toast.style.background = '#450a0a';
                toast.style.border = '1px solid rgba(248, 113, 113, 0.45)';
                toast.style.color = '#fecaca';
            } else {
                toast.style.background = '#052e16';
                toast.style.border = '1px solid rgba(52, 211, 153, 0.45)';
                toast.style.color = '#a7f3d0';
            }
            toast.innerHTML = `<i class="ph-bold ${type === 'error' ? 'ph-warning-circle' : 'ph-check-circle'}"></i> <span>${this.escapeHtml(message)}</span>`;
            document.body.appendChild(toast);
            setTimeout(() => toast.remove(), 3400);
        }

        track(action) {
            if (typeof window.trackFeatureUsage === 'function') {
                window.trackFeatureUsage('Study Planner', action);
            }
        }

        async init() {
            this.populateSubjectDatalist();
            await this.loadDashboard();
            this.startCountdownTicker();
        }

        populateSubjectDatalist() {
            if (document.getElementById('planner-subjects-list')) return;
            const dl = document.createElement('datalist');
            dl.id = 'planner-subjects-list';
            this.getSubjectsCatalog().forEach(sub => {
                const opt = document.createElement('option');
                opt.value = sub;
                dl.appendChild(opt);
            });
            document.body.appendChild(dl);
        }

        startCountdownTicker() {
            if (this.countdownInterval) clearInterval(this.countdownInterval);
            this.countdownInterval = setInterval(() => {
                this.root.querySelectorAll('[data-countdown-iso]').forEach(el => {
                    const iso = el.getAttribute('data-countdown-iso');
                    el.textContent = this.formatLiveCountdown(iso);
                });
            }, 1000);
        }

        formatLiveCountdown(iso) {
            const diff = new Date(iso).getTime() - Date.now();
            if (Number.isNaN(diff)) return '--';
            if (diff <= 0) return 'Exam time reached';
            const d = Math.floor(diff / 86400000);
            const h = Math.floor((diff % 86400000) / 3600000);
            const m = Math.floor((diff % 3600000) / 60000);
            const s = Math.floor((diff % 60000) / 1000);
            if (d > 0) return `${d}d ${h}h ${m}m`;
            return `${String(h).padStart(2, '0')}h ${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s`;
        }

        async loadDashboard() {
            this.state.loading = true;
            this.state.error = null;
            this.state.errorCode = null;
            this.state.errorStatus = null;
            this.render();

            try {
                if (window.ssSessionReadyPromise) {
                    await window.ssSessionReadyPromise;
                }
                const data = await this.apiFetch('/api/planner/dashboard');
                this.state.exams = data.exams || [];
                this.state.plans = data.plans || [];
                this.state.tasks = data.tasks || [];
                this.state.reminders = data.reminders || [];
                this.state.summary = data.summary || null;
                this.state.loading = false;
                this.state.error = null;
                this.state.errorCode = null;
                this.state.errorStatus = null;
            } catch (err) {
                this.state.loading = false;
                this.state.error = err.message;
                this.state.errorCode = err.code || null;
                this.state.errorStatus = err.status || null;
            }
            this.render();
        }

        // ── Render Orchestrator ──────────────────────────────────
        render() {
            if (!this.root) return;

            if (this.state.loading && !this.state.summary) {
                this.root.innerHTML = `
                    <div class="planner-shell p-8 md:p-10 text-center">
                        <div class="inline-flex items-center gap-3 text-indigo-300 text-sm font-semibold">
                            <span class="h-5 w-5 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin"></span>
                            Loading your synced Study Planner & Exam Tracker...
                        </div>
                    </div>`;
                return;
            }

            if (this.state.error && !this.state.summary) {
                this.root.innerHTML = this.renderErrorState();
                this.bindErrorEvents();
                return;
            }

            const summary = this.state.summary || {};
            const unreadCount = summary.unreadNotificationsCount || 0;

            this.root.innerHTML = `
                <div class="planner-shell p-5 sm:p-8 lg:p-10">
                    ${this.renderHeader(unreadCount)}
                    ${this.state.notifOpen ? this.renderNotificationDrawer() : ''}
                    ${this.renderKpiStrip(summary)}
                    ${this.renderTabBar()}
                    <div class="mt-6">
                        ${this.state.activeTab === 'overview' ? this.renderOverviewTab(summary) : ''}
                        ${this.state.activeTab === 'plans' ? this.renderPlansTab(summary) : ''}
                        ${this.state.activeTab === 'calendar' ? this.renderCalendarTab() : ''}
                        ${this.state.activeTab === 'analytics' ? this.renderAnalyticsTab(summary) : ''}
                    </div>
                </div>
            `;

            this.bindEvents();
        }

        renderErrorState() {
            const isMigration = this.state.errorCode === 'PLANNER_MIGRATION_REQUIRED';
            const isAuthError = ['NO_TOKEN', 'HTTP_401', 'AUTHENTICATION_ERROR'].includes(this.state.errorCode) || this.state.errorStatus === 401;
            const friendlyMsg = isAuthError
                ? `${this.state.error} Please sign in again to load your personal Study Planner.`
                : this.state.error;
            return `
                <div class="planner-shell p-7 sm:p-10">
                    <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div>
                            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-xs font-bold uppercase tracking-wider mb-3">
                                <i class="ph-fill ph-calendar-check"></i> Study Planner & Exam Tracker
                            </div>
                            <h2 class="text-2xl sm:text-3xl font-display font-bold text-white mb-2">Personal Study Planner</h2>
                            <p class="text-sm text-amber-300 flex items-center gap-2">
                                <i class="ph-bold ph-warning-circle text-lg shrink-0"></i>
                                <span>${this.escapeHtml(friendlyMsg)}</span>
                            </p>
                            ${isMigration ? `<p class="text-xs text-slate-400 mt-2">Apply <code>db/migrations/002_study_planner.sql</code> in Supabase SQL Editor (or run <code>npm run setup-db</code> with <code>DATABASE_URL</code>) to activate cloud sync.</p>` : ''}
                        </div>
                        <div class="flex items-center gap-3 shrink-0">
                            ${isAuthError
                                ? `<button id="planner-relogin-btn" class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all flex items-center gap-1.5"><i class="ph-bold ph-sign-in"></i> Sign In Again</button>`
                                : `<button id="planner-retry-btn" class="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all flex items-center gap-1.5"><i class="ph-bold ph-arrows-clockwise"></i> Retry Connection</button>`
                            }
                        </div>
                    </div>
                </div>
            `;
        }

        bindErrorEvents() {
            const reloginBtn = this.root.querySelector('#planner-relogin-btn');
            if (reloginBtn) {
                reloginBtn.addEventListener('click', () => {
                    if (typeof window.reauthenticateSession === 'function') {
                        window.reauthenticateSession();
                    } else {
                        sessionStorage.removeItem('ss_user');
                        sessionStorage.removeItem('ss_token');
                        sessionStorage.removeItem('ss_refresh_token');
                        window.location.href = '/login?expired=1';
                    }
                });
            }
            const retryBtn = this.root.querySelector('#planner-retry-btn');
            if (retryBtn) retryBtn.addEventListener('click', () => this.loadDashboard());
        }

        renderHeader(unreadCount) {
            return `
                <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-white/10">
                    <div>
                        <div class="flex flex-wrap items-center gap-2 mb-2">
                            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-[11px] font-bold uppercase tracking-wider">
                                <i class="ph-fill ph-calendar-check"></i> Study Planner & Exam Tracker
                            </span>
                            <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-[11px] font-semibold">
                                <span class="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span> Cloud Synced
                            </span>
                        </div>
                        <h2 class="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">Your Exam Roadmap & Daily Study Hub</h2>
                        <p class="text-xs sm:text-sm text-slate-400 mt-1">Manage upcoming exams, subject-wise plans, daily checklists, deadlines & personalized reminders.</p>
                    </div>

                    <div class="flex flex-wrap items-center gap-2.5">
                        <button id="planner-notif-toggle" class="relative px-3.5 py-2.5 rounded-xl bg-zinc-900/90 hover:bg-zinc-800 border border-white/10 text-slate-200 text-xs font-bold flex items-center gap-2 transition-all">
                            <i class="ph-bold ph-bell text-base ${unreadCount > 0 ? 'text-amber-400' : 'text-slate-300'}"></i>
                            <span>Alerts</span>
                            ${unreadCount > 0 ? `<span class="px-1.5 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-extrabold leading-none">${unreadCount}</span>` : ''}
                        </button>
                        <button data-open-modal="exam" class="px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/20 flex items-center gap-1.5 transition-all">
                            <i class="ph-bold ph-plus"></i> Add Exam
                        </button>
                        <button data-open-modal="plan" class="px-3.5 py-2.5 rounded-xl bg-zinc-900/90 hover:bg-zinc-800 border border-indigo-500/30 text-indigo-300 text-xs font-bold flex items-center gap-1.5 transition-all">
                            <i class="ph-bold ph-books"></i> New Plan
                        </button>
                        <button data-open-modal="task" class="px-3.5 py-2.5 rounded-xl bg-zinc-900/90 hover:bg-zinc-800 border border-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center gap-1.5 transition-all">
                            <i class="ph-bold ph-check-square-offset"></i> Add Task
                        </button>
                    </div>
                </div>
            `;
        }

        renderNotificationDrawer() {
            const alerts = this.state.summary?.systemAlerts || [];
            const reminders = this.state.reminders || [];

            return `
                <div class="planner-notif-panel p-4" id="planner-notif-drawer">
                    <div class="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
                        <div class="flex items-center gap-2">
                            <i class="ph-fill ph-bell-ringing text-amber-400 text-lg"></i>
                            <h4 class="text-sm font-bold text-white font-display">Notification Centre</h4>
                        </div>
                        <div class="flex items-center gap-2">
                            <button data-open-modal="reminder" class="px-2.5 py-1 rounded-lg bg-indigo-600/25 hover:bg-indigo-600/40 border border-indigo-500/35 text-indigo-300 text-[11px] font-bold">+ Reminder</button>
                            <button id="planner-notif-close" class="text-slate-400 hover:text-white text-sm px-1">&times;</button>
                        </div>
                    </div>

                    ${alerts.length === 0 && reminders.length === 0 ? `
                        <div class="text-center py-8 text-xs text-slate-400">
                            <i class="ph-fill ph-check-circle text-emerald-400 text-2xl block mb-1.5"></i>
                            You're all caught up! No urgent exam or task alerts right now.
                        </div>
                    ` : `
                        <div class="space-y-2.5">
                            ${alerts.map(a => `
                                <div class="p-3 rounded-xl ${a.severity === 'critical' ? 'bg-rose-500/10 border border-rose-500/30' : a.severity === 'warning' ? 'bg-amber-500/10 border border-amber-500/30' : 'bg-indigo-500/10 border border-indigo-500/25'}">
                                    <div class="flex items-start justify-between gap-2">
                                        <span class="text-xs font-bold text-white">${this.escapeHtml(a.title)}</span>
                                        <span class="text-[10px] uppercase font-bold ${a.severity === 'critical' ? 'text-rose-300' : a.severity === 'warning' ? 'text-amber-300' : 'text-indigo-300'}">${this.escapeHtml(a.category.replace('_', ' '))}</span>
                                    </div>
                                    <p class="text-[11px] text-slate-300 mt-1">${this.escapeHtml(a.message)}</p>
                                </div>
                            `).join('')}

                            ${reminders.map(r => `
                                <div class="p-3 rounded-xl bg-zinc-900/90 border ${r.is_read ? 'border-white/5 opacity-70' : 'border-indigo-500/35'}">
                                    <div class="flex items-start justify-between gap-2">
                                        <div>
                                            <div class="text-xs font-bold text-white">${this.escapeHtml(r.title)}</div>
                                            <div class="text-[10px] text-slate-400 mt-0.5">${new Date(r.remind_at).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}</div>
                                        </div>
                                        <div class="flex items-center gap-1 shrink-0">
                                            ${!r.is_read ? `<button data-reminder-read="${r.id}" title="Mark read" class="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 text-[10px] font-bold">Read</button>` : ''}
                                            <button data-reminder-dismiss="${r.id}" title="Dismiss" class="px-1.5 py-0.5 rounded bg-zinc-800 text-slate-400 hover:text-rose-300 text-[10px] font-bold">Dismiss</button>
                                        </div>
                                    </div>
                                    ${r.message ? `<p class="text-[11px] text-slate-300 mt-1.5">${this.escapeHtml(r.message)}</p>` : ''}
                                </div>
                            `).join('')}
                        </div>
                    `}
                </div>
            `;
        }

        renderKpiStrip(summary) {
            const pct = summary.overallCompletionPct || 0;
            const ringDash = 188.5; // 2 * pi * 30
            const ringOffset = ringDash - (pct / 100) * ringDash;
            const nextExam = summary.nextExam;
            const daily = summary.dailyGoals || { total: 0, completed: 0, completionPct: 0 };
            const overdue = summary.overdueCount || 0;

            return `
                <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mt-6">
                    <!-- KPI 1: Overall Progress Ring -->
                    <div class="planner-card p-4 flex items-center gap-4">
                        <svg width="72" height="72" viewBox="0 0 72 72" class="shrink-0">
                            <circle cx="36" cy="36" r="30" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="6"></circle>
                            <circle cx="36" cy="36" r="30" fill="none" stroke="url(#plannerGrad)" stroke-width="6" stroke-linecap="round"
                                stroke-dasharray="${ringDash}" stroke-dashoffset="${ringOffset}" transform="rotate(-90 36 36)"></circle>
                            <defs>
                                <linearGradient id="plannerGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stop-color="#6366f1"/>
                                    <stop offset="100%" stop-color="#10b981"/>
                                </linearGradient>
                            </defs>
                            <text x="36" y="40" text-anchor="middle" fill="#fff" font-size="14" font-weight="700" font-family="Space Grotesk, sans-serif">${pct}%</text>
                        </svg>
                        <div>
                            <div class="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Study Progress</div>
                            <div class="text-lg font-bold text-white font-display">${summary.completedTopics || 0} / ${summary.totalTopics || 0} Topics</div>
                            <div class="text-xs text-slate-400 mt-0.5">${summary.pendingTopics || 0} pending • ${summary.totalPlans || 0} plans</div>
                        </div>
                    </div>

                    <!-- KPI 2: Next Exam Live Countdown -->
                    <div class="planner-card p-4">
                        <div class="flex items-center justify-between mb-1">
                            <span class="text-[11px] uppercase tracking-wider text-amber-400 font-semibold">Next Exam Countdown</span>
                            ${nextExam ? `<span class="planner-priority-badge priority-${this.escapeHtml(nextExam.priority)}">${this.escapeHtml(nextExam.priority)}</span>` : ''}
                        </div>
                        ${nextExam ? `
                            <div class="text-base font-bold text-white truncate">${this.escapeHtml(nextExam.subject)}</div>
                            <div class="text-xl font-extrabold font-display text-amber-300 mt-0.5" data-countdown-iso="${this.escapeHtml(nextExam.exam_date)}">${this.formatLiveCountdown(nextExam.exam_date)}</div>
                            <div class="text-[11px] text-slate-400 mt-0.5 truncate">${new Date(nextExam.exam_date).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}</div>
                        ` : `
                            <div class="text-sm font-bold text-white mt-1">No upcoming exams</div>
                            <p class="text-xs text-slate-400 mt-1">Click "+ Add Exam" to track your next Midsem or Endsem.</p>
                        `}
                    </div>

                    <!-- KPI 3: Daily Study Goals -->
                    <div class="planner-card p-4 flex flex-col justify-between">
                        <div>
                            <div class="flex items-center justify-between">
                                <span class="text-[11px] uppercase tracking-wider text-emerald-400 font-semibold">Today's Study Goals</span>
                                <span class="text-xs font-bold text-emerald-300">${daily.completed}/${daily.total}</span>
                            </div>
                            <div class="text-lg font-bold text-white font-display mt-1">${daily.completionPct}% Complete</div>
                        </div>
                        <div class="mt-2">
                            <div class="planner-progress-track">
                                <div class="planner-progress-fill" style="width:${daily.completionPct}%"></div>
                            </div>
                            <div class="text-[11px] text-slate-400 mt-1.5">${daily.remaining > 0 ? `${daily.remaining} target task${daily.remaining > 1 ? 's' : ''} left today` : (daily.total > 0 ? 'All daily goals achieved!' : 'Add a daily goal below')}</div>
                        </div>
                    </div>

                    <!-- KPI 4: Overdue & Urgent Alerts -->
                    <div class="planner-card p-4 flex flex-col justify-between">
                        <div class="flex items-center justify-between">
                            <span class="text-[11px] uppercase tracking-wider ${overdue > 0 ? 'text-rose-400' : 'text-cyan-400'} font-semibold">Deadline Health</span>
                            <i class="ph-fill ${overdue > 0 ? 'ph-warning text-rose-400' : 'ph-shield-check text-emerald-400'} text-lg"></i>
                        </div>
                        <div class="mt-1">
                            <div class="text-lg font-bold text-white font-display">${overdue} Overdue Task${overdue === 1 ? '' : 's'}</div>
                            <div class="text-xs text-slate-400 mt-0.5">${summary.upcomingExamsCount || 0} active upcoming exam${(summary.upcomingExamsCount || 0) === 1 ? '' : 's'}</div>
                        </div>
                        <div class="text-[11px] ${overdue > 0 ? 'text-rose-300' : 'text-emerald-300'} mt-1.5 font-medium">
                            ${overdue > 0 ? 'Needs attention — clear overdue items below' : 'Schedule on track with zero overdue tasks'}
                        </div>
                    </div>
                </div>
            `;
        }

        renderTabBar() {
            const tabs = [
                { id: 'overview', label: 'Overview & Daily Goals', icon: 'ph-squares-four' },
                { id: 'plans', label: 'Subject Plans', icon: 'ph-books' },
                { id: 'calendar', label: 'Schedule & Calendar', icon: 'ph-calendar' },
                { id: 'analytics', label: 'Progress & Charts', icon: 'ph-chart-pie-slice' }
            ];
            return `
                <div class="flex flex-wrap items-center gap-2 mt-6">
                    ${tabs.map(t => `
                        <button class="planner-tab-btn ${this.state.activeTab === t.id ? 'active' : ''}" data-tab="${t.id}">
                            <i class="ph-bold ${t.icon}"></i>
                            <span>${t.label}</span>
                        </button>
                    `).join('')}
                </div>
            `;
        }

        // ── Tab 1: Overview, Countdowns, Daily Checklist & Subject Progress ──
        renderOverviewTab(summary) {
            const today = summary.today || new Date().toISOString().slice(0, 10);
            const todayTasks = this.state.tasks.filter(t => t.isToday || t.is_daily_goal || t.isOverdue);
            const upcomingExams = this.state.exams.filter(e => e.status !== 'cancelled').slice(0, 6);
            const subjectProgress = summary.subjectProgress || [];

            return `
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <!-- Left: Upcoming Exam Countdowns -->
                    <div class="lg:col-span-7 space-y-4">
                        <div class="flex items-center justify-between">
                            <h3 class="text-base font-bold text-white font-display flex items-center gap-2">
                                <i class="ph-fill ph-exam text-indigo-400"></i> Upcoming Exams & Countdowns
                            </h3>
                            <button data-open-modal="exam" class="text-xs font-bold text-indigo-400 hover:text-indigo-300">+ Schedule Exam</button>
                        </div>

                        ${upcomingExams.length === 0 ? `
                            <div class="planner-card p-6 text-center">
                                <i class="ph-duotone ph-calendar-plus text-3xl text-indigo-400 mb-2"></i>
                                <div class="text-sm font-bold text-white">No Exams Added Yet</div>
                                <p class="text-xs text-slate-400 mt-1 mb-4">Add your upcoming Midsem, Endsem, or Lab evaluations to unlock live countdowns and automated reminders.</p>
                                <button data-open-modal="exam" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold">Add Your First Exam</button>
                            </div>
                        ` : `
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                                ${upcomingExams.map(ex => {
                                    const diffMs = new Date(ex.exam_date).getTime() - Date.now();
                                    const isUrgent = diffMs > 0 && diffMs <= 7 * 86400000;
                                    const isPast = diffMs <= 0;
                                    return `
                                        <div class="planner-card p-4 flex flex-col justify-between ${isUrgent ? 'border-amber-500/40' : ''}">
                                            <div>
                                                <div class="flex items-start justify-between gap-2 mb-2">
                                                    <span class="planner-priority-badge priority-${this.escapeHtml(ex.priority)}">${this.escapeHtml(ex.priority)}</span>
                                                    <div class="flex items-center gap-1.5">
                                                        <button data-edit-exam="${ex.id}" title="Edit exam" class="text-slate-400 hover:text-indigo-300 text-xs p-1"><i class="ph-bold ph-pencil-simple"></i></button>
                                                        <button data-delete-exam="${ex.id}" title="Delete exam" class="text-slate-400 hover:text-rose-400 text-xs p-1"><i class="ph-bold ph-trash"></i></button>
                                                    </div>
                                                </div>
                                                <h4 class="text-sm font-bold text-white font-display">${this.escapeHtml(ex.subject)}</h4>
                                                ${ex.title ? `<div class="text-xs text-indigo-300 font-medium">${this.escapeHtml(ex.title)}</div>` : ''}
                                                <div class="text-sm font-extrabold font-display mt-2 ${isPast ? 'text-slate-400' : isUrgent ? 'text-amber-300' : 'text-emerald-300'}" data-countdown-iso="${this.escapeHtml(ex.exam_date)}">
                                                    ${this.formatLiveCountdown(ex.exam_date)}
                                                </div>
                                                <div class="text-[11px] text-slate-400 mt-0.5">${new Date(ex.exam_date).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}</div>
                                                ${ex.syllabus ? `<p class="text-[11px] text-slate-400 mt-2 line-clamp-2"><strong class="text-slate-300">Syllabus:</strong> ${this.escapeHtml(ex.syllabus)}</p>` : ''}
                                                ${ex.notes ? `<p class="text-[11px] text-slate-500 mt-1 line-clamp-2">${this.escapeHtml(ex.notes)}</p>` : ''}
                                            </div>
                                            <div class="flex items-center justify-between mt-3 pt-2.5 border-t border-white/5 text-[11px]">
                                                <span class="${ex.status === 'completed' ? 'text-emerald-400' : 'text-slate-400'} font-semibold capitalize">${this.escapeHtml(ex.status)}</span>
                                                <button data-quick-plan-exam="${ex.id}" class="text-indigo-400 hover:text-indigo-300 font-bold">+ Create Plan</button>
                                            </div>
                                        </div>
                                    `;
                                }).join('')}
                            </div>
                        `}
                    </div>

                    <!-- Right: Daily Goals & Overdue Checklist -->
                    <div class="lg:col-span-5 space-y-4">
                        <div class="flex items-center justify-between">
                            <h3 class="text-base font-bold text-white font-display flex items-center gap-2">
                                <i class="ph-fill ph-check-circle text-emerald-400"></i> Daily Goals & Urgent Tasks
                            </h3>
                            <span class="text-[11px] text-slate-400 font-mono">${today}</span>
                        </div>

                        <div class="planner-card p-4 space-y-3">
                            <form id="planner-quick-daily-form" class="flex gap-2">
                                <input type="text" id="planner-quick-daily-title" placeholder="Quick daily study goal (e.g. Solve OS 2024 PYQ)..." class="planner-input flex-1" required>
                                <input type="text" id="planner-quick-daily-subj" list="planner-subjects-list" placeholder="Subject" class="planner-input w-28 sm:w-32" value="General">
                                <button type="submit" class="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shrink-0">+</button>
                            </form>

                            <div class="space-y-2 max-h-80 overflow-y-auto pr-1">
                                ${todayTasks.length === 0 ? `
                                    <p class="text-xs text-slate-400 text-center py-6">No tasks scheduled for today or overdue. Add a quick daily study goal above!</p>
                                ` : todayTasks.map(t => this.renderTaskRow(t)).join('')}
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Subject-Wise Completion Progress -->
                <div class="mt-6 planner-card p-5">
                    <div class="flex items-center justify-between mb-4">
                        <h3 class="text-base font-bold text-white font-display flex items-center gap-2">
                            <i class="ph-fill ph-chart-bar text-purple-400"></i> Subject-Wise Progress
                        </h3>
                        <button data-open-modal="plan" class="text-xs font-bold text-indigo-400 hover:text-indigo-300">+ New Subject Plan</button>
                    </div>
                    ${subjectProgress.length === 0 ? `
                        <p class="text-xs text-slate-400">Create a subject study plan or add study topics to track subject-by-subject completion percentages.</p>
                    ` : `
                        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            ${subjectProgress.map(sp => `
                                <div class="p-3.5 rounded-xl bg-black/40 border border-white/5">
                                    <div class="flex items-center justify-between gap-2 mb-1.5">
                                        <span class="text-xs font-bold text-white truncate">${this.escapeHtml(sp.subject)}</span>
                                        <span class="text-xs font-extrabold text-indigo-300">${sp.completionPct}%</span>
                                    </div>
                                    <div class="planner-progress-track mb-2">
                                        <div class="planner-progress-fill" style="width:${sp.completionPct}%"></div>
                                    </div>
                                    <div class="flex items-center justify-between text-[11px] text-slate-400">
                                        <span>${sp.completedTasks}/${sp.totalTasks} tasks done</span>
                                        ${sp.overdueTasks > 0 ? `<span class="text-rose-400 font-semibold">${sp.overdueTasks} overdue</span>` : `<span>${sp.pendingTasks + sp.inProgressTasks} remaining</span>`}
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    `}
                </div>
            `;
        }

        // ── Tab 2: Subject-Wise Study Plans & Topics ──
        renderPlansTab() {
            const subjFilter = this.state.planFilterSubject.toLowerCase();
            const filteredPlans = this.state.plans.filter(p => {
                if (subjFilter && !(p.subject || '').toLowerCase().includes(subjFilter)) return false;
                if (this.state.planFilterStatus && p.status !== this.state.planFilterStatus) return false;
                return true;
            });
            const unassignedTasks = this.state.tasks.filter(t => !t.plan_id);

            return `
                <div class="space-y-5">
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div class="flex flex-wrap items-center gap-2.5">
                            <input id="planner-filter-subject" type="text" placeholder="Filter by subject..." value="${this.escapeHtml(this.state.planFilterSubject)}" class="planner-input w-48">
                            <select id="planner-filter-status" class="planner-input w-36">
                                <option value="">All Statuses</option>
                                <option value="active" ${this.state.planFilterStatus === 'active' ? 'selected' : ''}>Active</option>
                                <option value="completed" ${this.state.planFilterStatus === 'completed' ? 'selected' : ''}>Completed</option>
                                <option value="archived" ${this.state.planFilterStatus === 'archived' ? 'selected' : ''}>Archived</option>
                            </select>
                        </div>
                        <div class="flex items-center gap-2">
                            <button data-open-modal="plan" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold">+ Create Study Plan</button>
                            <button data-open-modal="task" class="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-bold">+ Add Topic / Task</button>
                        </div>
                    </div>

                    ${filteredPlans.length === 0 ? `
                        <div class="planner-card p-8 text-center">
                            <div class="text-sm font-bold text-white">No study plans match this filter</div>
                            <p class="text-xs text-slate-400 mt-1 mb-4">Build structured study plans per subject with topics, target dates, and completion checklists.</p>
                            <button data-open-modal="plan" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold">New Study Plan</button>
                        </div>
                    ` : `
                        <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
                            ${filteredPlans.map(plan => {
                                const planTasks = this.state.tasks.filter(t => t.plan_id === plan.id);
                                const done = planTasks.filter(t => t.status === 'completed').length;
                                const pct = planTasks.length > 0 ? Math.round((done / planTasks.length) * 100) : 0;
                                return `
                                    <div class="planner-card p-5 flex flex-col justify-between">
                                        <div>
                                            <div class="flex items-start justify-between gap-2 mb-2">
                                                <div>
                                                    <span class="text-[11px] font-bold text-indigo-400 uppercase tracking-wider">${this.escapeHtml(plan.subject)}</span>
                                                    <h4 class="text-base font-bold text-white font-display mt-0.5">${this.escapeHtml(plan.title)}</h4>
                                                </div>
                                                <div class="flex items-center gap-1.5 shrink-0">
                                                    <span class="planner-priority-badge priority-${this.escapeHtml(plan.priority)}">${this.escapeHtml(plan.priority)}</span>
                                                    <button data-edit-plan="${plan.id}" class="text-slate-400 hover:text-indigo-300 text-xs p-1" title="Edit plan"><i class="ph-bold ph-pencil-simple"></i></button>
                                                    <button data-delete-plan="${plan.id}" class="text-slate-400 hover:text-rose-400 text-xs p-1" title="Delete plan"><i class="ph-bold ph-trash"></i></button>
                                                </div>
                                            </div>

                                            <div class="flex flex-wrap items-center gap-3 text-[11px] text-slate-400 mb-3">
                                                ${plan.target_date ? `<span><i class="ph-bold ph-calendar"></i> Target: ${this.escapeHtml(plan.target_date)}</span>` : ''}
                                                <span><i class="ph-bold ph-clock"></i> ${plan.daily_goal_minutes}m / day</span>
                                                <span class="text-emerald-300 font-bold">${pct}% (${done}/${planTasks.length} topics)</span>
                                            </div>

                                            <div class="planner-progress-track mb-4">
                                                <div class="planner-progress-fill" style="width:${pct}%"></div>
                                            </div>

                                            ${plan.notes ? `<p class="text-xs text-slate-400 mb-3">${this.escapeHtml(plan.notes)}</p>` : ''}

                                            <div class="space-y-2 max-h-60 overflow-y-auto pr-1">
                                                ${planTasks.length === 0
                                                    ? `<p class="text-xs text-slate-500 italic py-2">No topics added yet — add your first topic below.</p>`
                                                    : planTasks.map(t => this.renderTaskRow(t)).join('')
                                                }
                                            </div>
                                        </div>

                                        <div class="mt-4 pt-3 border-t border-white/5 flex justify-end">
                                            <button data-add-task-to-plan="${plan.id}" class="text-xs font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1">
                                                <i class="ph-bold ph-plus"></i> Add Topic / Task to Plan
                                            </button>
                                        </div>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    `}

                    ${unassignedTasks.length > 0 ? `
                        <div class="planner-card p-5">
                            <h4 class="text-sm font-bold text-white font-display mb-3">Standalone Tasks & Daily Goals (${unassignedTasks.length})</h4>
                            <div class="space-y-2">
                                ${unassignedTasks.map(t => this.renderTaskRow(t)).join('')}
                            </div>
                        </div>
                    ` : ''}
                </div>
            `;
        }

        // ── Tab 3: Interactive Daily / Weekly / Monthly Calendar ──
        renderCalendarTab() {
            const view = this.state.calendarView;
            const anchor = this.state.selectedDate;
            const [y, m, d] = anchor.split('-').map(Number);
            const anchorDate = new Date(Date.UTC(y, m - 1, d));
            const todayStr = new Date().toISOString().slice(0, 10);

            const dateItems = (dateStr) => ({
                exams: this.state.exams.filter(e => String(e.exam_date).slice(0, 10) === dateStr),
                tasks: this.state.tasks.filter(t => String(t.target_date).slice(0, 10) === dateStr)
            });

            let scheduleHtml = '';

            if (view === 'daily') {
                const { exams, tasks } = dateItems(anchor);
                const label = anchorDate.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
                scheduleHtml = `
                    <div class="planner-card p-5 space-y-4">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <h4 class="text-base font-bold text-white font-display">${this.escapeHtml(label)}</h4>
                            <div class="flex gap-2">
                                <button data-add-task-date="${anchor}" class="px-3 py-1.5 rounded-lg bg-emerald-600/25 border border-emerald-500/35 text-emerald-300 text-xs font-bold">+ Task on Date</button>
                                <button data-add-exam-date="${anchor}" class="px-3 py-1.5 rounded-lg bg-indigo-600/25 border border-indigo-500/35 text-indigo-300 text-xs font-bold">+ Exam on Date</button>
                            </div>
                        </div>
                        ${exams.length > 0 ? `
                            <div class="space-y-2">
                                <div class="text-xs font-bold text-amber-400 uppercase tracking-wider">Scheduled Exams</div>
                                ${exams.map(e => `<div class="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between"><div><span class="text-sm font-bold text-white">${this.escapeHtml(e.subject)}</span> <span class="text-xs text-slate-300">${this.escapeHtml(e.title)}</span></div><span class="planner-priority-badge priority-${this.escapeHtml(e.priority)}">${this.escapeHtml(e.priority)}</span></div>`).join('')}
                            </div>
                        ` : ''}
                        <div class="space-y-2">
                            <div class="text-xs font-bold text-indigo-400 uppercase tracking-wider">Study Tasks & Topics (${tasks.length})</div>
                            ${tasks.length === 0 ? `<p class="text-xs text-slate-400 py-4">No study tasks scheduled for ${anchor}.</p>` : tasks.map(t => this.renderTaskRow(t)).join('')}
                        </div>
                    </div>
                `;
            } else if (view === 'weekly') {
                const startDay = new Date(anchorDate);
                startDay.setUTCDate(startDay.getUTCDate() - startDay.getUTCDay());
                const days = Array.from({ length: 7 }, (_, i) => {
                    const dt = new Date(startDay);
                    dt.setUTCDate(startDay.getUTCDate() + i);
                    return dt.toISOString().slice(0, 10);
                });
                scheduleHtml = `
                    <div class="grid grid-cols-1 md:grid-cols-7 gap-3">
                        ${days.map(ds => {
                            const dtObj = new Date(ds + 'T00:00:00Z');
                            const { exams, tasks } = dateItems(ds);
                            const isToday = ds === todayStr;
                            const isSel = ds === anchor;
                            return `
                                <div class="planner-card p-3 flex flex-col justify-between ${isToday ? 'border-emerald-500/50' : ''} ${isSel ? 'ring-1 ring-indigo-500' : ''}" data-select-date="${ds}">
                                    <div>
                                        <div class="flex items-center justify-between mb-2 pb-1.5 border-b border-white/5">
                                            <span class="text-[11px] font-bold uppercase ${isToday ? 'text-emerald-400' : 'text-slate-400'}">${dtObj.toLocaleDateString('en-US', { weekday: 'short', timeZone: 'UTC' })}</span>
                                            <span class="text-xs font-bold ${isToday ? 'text-emerald-300' : 'text-white'}">${dtObj.getUTCDate()}</span>
                                        </div>
                                        <div class="space-y-1.5">
                                            ${exams.map(e => `<div class="px-2 py-1 rounded-lg bg-amber-500/20 border border-amber-500/35 text-[10px] font-bold text-amber-200 truncate" title="${this.escapeHtml(e.subject)}">🎓 ${this.escapeHtml(e.subject)}</div>`).join('')}
                                            ${tasks.map(t => `
                                                <div class="px-2 py-1 rounded-lg ${t.status === 'completed' ? 'bg-emerald-500/10 text-emerald-300 line-through opacity-75' : 'bg-indigo-500/15 text-indigo-200'} border border-white/5 text-[10px] flex items-center gap-1.5" data-toggle-task-stop="${t.id}">
                                                    <span class="h-1.5 w-1.5 rounded-full ${t.status === 'completed' ? 'bg-emerald-400' : t.isOverdue ? 'bg-rose-400' : 'bg-indigo-400'} shrink-0"></span>
                                                    <span class="truncate">${this.escapeHtml(t.title)}</span>
                                                </div>
                                            `).join('')}
                                            ${exams.length === 0 && tasks.length === 0 ? `<div class="text-[10px] text-slate-600 py-3 text-center">Free</div>` : ''}
                                        </div>
                                    </div>
                                    <button data-add-task-date="${ds}" class="mt-3 text-[10px] font-bold text-slate-400 hover:text-indigo-300 text-left">+ Add</button>
                                </div>
                            `;
                        }).join('')}
                    </div>
                `;
            } else {
                // Monthly view
                const firstOfMonth = new Date(Date.UTC(y, m - 1, 1));
                const startOffset = firstOfMonth.getUTCDay();
                const daysInMonth = new Date(Date.UTC(y, m, 0)).getUTCDate();
                const cells = [];
                for (let i = 0; i < startOffset; i++) {
                    const prev = new Date(Date.UTC(y, m - 1, 1 - (startOffset - i)));
                    cells.push({ ds: prev.toISOString().slice(0, 10), muted: true });
                }
                for (let day = 1; day <= daysInMonth; day++) {
                    const cur = new Date(Date.UTC(y, m - 1, day));
                    cells.push({ ds: cur.toISOString().slice(0, 10), muted: false });
                }
                while (cells.length % 7 !== 0) {
                    const nextIdx = cells.length - startOffset - daysInMonth + 1;
                    const nxt = new Date(Date.UTC(y, m, nextIdx));
                    cells.push({ ds: nxt.toISOString().slice(0, 10), muted: true });
                }

                const selData = dateItems(anchor);

                scheduleHtml = `
                    <div class="space-y-4">
                        <div class="planner-cal-grid text-center text-[11px] font-bold text-slate-400 uppercase pb-1">
                            <div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div>
                        </div>
                        <div class="planner-cal-grid">
                            ${cells.map(c => {
                                const { exams, tasks } = dateItems(c.ds);
                                const dayNum = parseInt(c.ds.slice(8, 10), 10);
                                return `
                                    <div class="planner-cal-day ${c.muted ? 'muted' : ''} ${c.ds === todayStr ? 'today' : ''} ${c.ds === anchor ? 'selected' : ''}" data-select-date="${c.ds}">
                                        <div class="flex items-center justify-between">
                                            <span class="text-xs font-bold ${c.ds === todayStr ? 'text-emerald-300' : 'text-white'}">${dayNum}</span>
                                            ${tasks.length > 0 ? `<span class="text-[9px] font-mono text-indigo-300">${tasks.filter(t => t.status === 'completed').length}/${tasks.length}</span>` : ''}
                                        </div>
                                        ${exams.slice(0, 2).map(e => `<div class="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-200 text-[9px] font-bold truncate">🎓 ${this.escapeHtml(e.subject)}</div>`).join('')}
                                        ${tasks.slice(0, 2).map(t => `<div class="px-1.5 py-0.5 rounded ${t.status === 'completed' ? 'bg-emerald-500/15 text-emerald-300' : 'bg-indigo-500/20 text-indigo-200'} text-[9px] truncate">${this.escapeHtml(t.title)}</div>`).join('')}
                                        ${(exams.length + tasks.length) > 4 ? `<div class="text-[9px] text-slate-400">+${exams.length + tasks.length - 4} more</div>` : ''}
                                    </div>
                                `;
                            }).join('')}
                        </div>

                        <div class="planner-card p-4">
                            <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                                <span class="text-sm font-bold text-white font-display">Selected Date: ${anchor}</span>
                                <div class="flex gap-2">
                                    <button data-add-task-date="${anchor}" class="px-3 py-1 rounded-lg bg-emerald-600/25 border border-emerald-500/35 text-emerald-300 text-xs font-bold">+ Add Task</button>
                                    <button data-add-exam-date="${anchor}" class="px-3 py-1 rounded-lg bg-indigo-600/25 border border-indigo-500/35 text-indigo-300 text-xs font-bold">+ Add Exam</button>
                                </div>
                            </div>
                            ${selData.exams.length === 0 && selData.tasks.length === 0
                                ? `<p class="text-xs text-slate-400">No exams or tasks scheduled on ${anchor}.</p>`
                                : `<div class="space-y-2">${selData.exams.map(e => `<div class="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/25 text-xs font-bold text-amber-200">🎓 Exam: ${this.escapeHtml(e.subject)} ${e.title ? `(${this.escapeHtml(e.title)})` : ''}</div>`).join('')}${selData.tasks.map(t => this.renderTaskRow(t)).join('')}</div>`
                            }
                        </div>
                    </div>
                `;
            }

            return `
                <div class="space-y-4">
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div class="flex items-center gap-2">
                            ${['daily', 'weekly', 'monthly'].map(v => `
                                <button data-cal-view="${v}" class="px-3 py-1.5 rounded-lg text-xs font-bold capitalize ${view === v ? 'bg-indigo-600 text-white' : 'bg-zinc-900 text-slate-400 hover:text-white border border-white/10'}">${v}</button>
                            `).join('')}
                        </div>
                        <div class="flex items-center gap-2">
                            <button id="cal-prev-btn" class="px-3 py-1.5 rounded-lg bg-zinc-900 border border-white/10 text-xs font-bold text-slate-300 hover:text-white"><i class="ph-bold ph-caret-left"></i></button>
                            <button id="cal-today-btn" class="px-3 py-1.5 rounded-lg bg-zinc-900 border border-white/10 text-xs font-bold text-emerald-300 hover:text-white">Today</button>
                            <span class="text-xs font-bold text-white font-mono px-2">${anchor}</span>
                            <button id="cal-next-btn" class="px-3 py-1.5 rounded-lg bg-zinc-900 border border-white/10 text-xs font-bold text-slate-300 hover:text-white"><i class="ph-bold ph-caret-right"></i></button>
                        </div>
                    </div>
                    ${scheduleHtml}
                </div>
            `;
        }

        // ── Tab 4: Visual Progress & Analytics ──
        renderAnalyticsTab(summary) {
            const total = Math.max(1, summary.totalTopics || 0);
            const completed = summary.completedTopics || 0;
            const inProg = summary.inProgressTopics || 0;
            const overdue = summary.overdueCount || 0;
            const pendingNormal = Math.max(0, (summary.pendingTopics || 0) - overdue);

            const circ = 2 * Math.PI * 52;
            const lenDone = (completed / total) * circ;
            const lenProg = (inProg / total) * circ;
            const lenOver = (overdue / total) * circ;
            const lenPend = (pendingNormal / total) * circ;

            const hoursPlanned = ((summary.totalEstimatedMinutes || 0) / 60).toFixed(1);
            const hoursDone = ((summary.completedMinutes || 0) / 60).toFixed(1);

            const byPriority = ['critical', 'high', 'medium', 'low'].map(p => ({
                priority: p,
                count: this.state.tasks.filter(t => t.priority === p).length
            }));

            return `
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <div class="lg:col-span-5 planner-card p-6 flex flex-col items-center justify-center text-center">
                        <h4 class="text-sm font-bold text-white font-display mb-4">Task Completion Breakdown</h4>
                        <svg width="160" height="160" viewBox="0 0 140 140">
                            <circle cx="70" cy="70" r="52" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="16"></circle>
                            <circle cx="70" cy="70" r="52" fill="none" stroke="#10b981" stroke-width="16" stroke-dasharray="${lenDone} ${circ}" stroke-dashoffset="0" transform="rotate(-90 70 70)"></circle>
                            <circle cx="70" cy="70" r="52" fill="none" stroke="#6366f1" stroke-width="16" stroke-dasharray="${lenProg} ${circ}" stroke-dashoffset="-${lenDone}" transform="rotate(-90 70 70)"></circle>
                            <circle cx="70" cy="70" r="52" fill="none" stroke="#f43f5e" stroke-width="16" stroke-dasharray="${lenOver} ${circ}" stroke-dashoffset="-${lenDone + lenProg}" transform="rotate(-90 70 70)"></circle>
                            <circle cx="70" cy="70" r="52" fill="none" stroke="#475569" stroke-width="16" stroke-dasharray="${lenPend} ${circ}" stroke-dashoffset="-${lenDone + lenProg + lenOver}" transform="rotate(-90 70 70)"></circle>
                            <text x="70" y="68" text-anchor="middle" fill="#fff" font-size="22" font-weight="800" font-family="Space Grotesk, sans-serif">${summary.overallCompletionPct || 0}%</text>
                            <text x="70" y="85" text-anchor="middle" fill="#94a3b8" font-size="10">Complete</text>
                        </svg>
                        <div class="grid grid-cols-2 gap-3 mt-5 w-full text-xs">
                            <div class="p-2 rounded-lg bg-black/40 border border-white/5 flex items-center gap-2"><span class="h-2.5 w-2.5 rounded-full bg-emerald-500"></span> Done: <strong class="text-white">${completed}</strong></div>
                            <div class="p-2 rounded-lg bg-black/40 border border-white/5 flex items-center gap-2"><span class="h-2.5 w-2.5 rounded-full bg-indigo-500"></span> Active: <strong class="text-white">${inProg}</strong></div>
                            <div class="p-2 rounded-lg bg-black/40 border border-white/5 flex items-center gap-2"><span class="h-2.5 w-2.5 rounded-full bg-rose-500"></span> Overdue: <strong class="text-white">${overdue}</strong></div>
                            <div class="p-2 rounded-lg bg-black/40 border border-white/5 flex items-center gap-2"><span class="h-2.5 w-2.5 rounded-full bg-slate-600"></span> Pending: <strong class="text-white">${pendingNormal}</strong></div>
                        </div>
                    </div>

                    <div class="lg:col-span-7 planner-card p-6 space-y-5">
                        <h4 class="text-sm font-bold text-white font-display">Study Effort & Priority Distribution</h4>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div class="p-4 rounded-xl bg-black/40 border border-white/5">
                                <span class="text-[11px] text-slate-400 uppercase font-semibold">Estimated Effort Completed</span>
                                <div class="text-2xl font-extrabold text-emerald-300 font-display mt-1">${hoursDone}h <span class="text-sm text-slate-400 font-normal">/ ${hoursPlanned}h planned</span></div>
                            </div>
                            <div class="p-4 rounded-xl bg-black/40 border border-white/5">
                                <span class="text-[11px] text-slate-400 uppercase font-semibold">Active Study Plans</span>
                                <div class="text-2xl font-extrabold text-indigo-300 font-display mt-1">${summary.totalPlans || 0} <span class="text-sm text-slate-400 font-normal">subjects</span></div>
                            </div>
                        </div>

                        <div class="space-y-3">
                            ${byPriority.map(item => {
                                const w = Math.round((item.count / total) * 100);
                                return `
                                    <div>
                                        <div class="flex justify-between text-xs mb-1">
                                            <span class="capitalize font-semibold text-slate-300">${item.priority} Priority</span>
                                            <span class="text-slate-400">${item.count} tasks</span>
                                        </div>
                                        <div class="planner-progress-track">
                                            <div class="planner-progress-fill" style="width:${w}%"></div>
                                        </div>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    </div>
                </div>
            `;
        }

        renderTaskRow(task) {
            const done = task.status === 'completed';
            return `
                <div class="planner-task-row ${task.isOverdue ? 'overdue' : ''} ${done ? 'completed' : ''}">
                    <div class="flex items-start gap-2.5 min-w-0 flex-1">
                        <button data-toggle-task="${task.id}" class="planner-check-btn ${done ? 'checked' : ''}" title="${done ? 'Mark pending' : 'Mark completed'}">
                            ${done ? '<i class="ph-bold ph-check text-xs"></i>' : ''}
                        </button>
                        <div class="min-w-0 flex-1">
                            <div class="text-xs font-semibold ${done ? 'line-through text-slate-400' : 'text-white'}">${this.escapeHtml(task.title)}</div>
                            <div class="flex flex-wrap items-center gap-2 mt-1 text-[10px] text-slate-400">
                                <span class="text-indigo-300 font-semibold">${this.escapeHtml(task.subject)}</span>
                                <span>• ${this.escapeHtml(task.target_date)}</span>
                                <span>• ${task.estimated_minutes || 30}m</span>
                                ${task.is_daily_goal ? `<span class="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 font-bold">Daily Goal</span>` : ''}
                                ${task.isOverdue ? `<span class="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold">Overdue</span>` : ''}
                            </div>
                        </div>
                    </div>
                    <div class="flex items-center gap-1 shrink-0">
                        <span class="planner-priority-badge priority-${this.escapeHtml(task.priority)} hidden sm:inline-flex">${this.escapeHtml(task.priority)}</span>
                        <button data-edit-task="${task.id}" class="text-slate-400 hover:text-indigo-300 text-xs p-1" title="Edit task"><i class="ph-bold ph-pencil-simple"></i></button>
                        <button data-delete-task="${task.id}" class="text-slate-400 hover:text-rose-400 text-xs p-1" title="Delete task"><i class="ph-bold ph-trash"></i></button>
                    </div>
                </div>
            `;
        }

        // ── Event Binding ────────────────────────────────────────
        bindEvents() {
            this.root.querySelectorAll('[data-tab]').forEach(btn => {
                btn.addEventListener('click', () => {
                    this.state.activeTab = btn.getAttribute('data-tab');
                    this.state.notifOpen = false;
                    this.track(`Switched Tab: ${this.state.activeTab}`);
                    this.render();
                });
            });

            const notifBtn = this.root.querySelector('#planner-notif-toggle');
            if (notifBtn) {
                notifBtn.addEventListener('click', () => {
                    this.state.notifOpen = !this.state.notifOpen;
                    this.render();
                });
            }
            const notifClose = this.root.querySelector('#planner-notif-close');
            if (notifClose) {
                notifClose.addEventListener('click', () => {
                    this.state.notifOpen = false;
                    this.render();
                });
            }

            // Modals
            this.root.querySelectorAll('[data-open-modal]').forEach(btn => {
                btn.addEventListener('click', () => this.openModal(btn.getAttribute('data-open-modal')));
            });
            this.root.querySelectorAll('[data-edit-exam]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const ex = this.state.exams.find(x => x.id === btn.getAttribute('data-edit-exam'));
                    if (ex) this.openModal('exam', ex);
                });
            });
            this.root.querySelectorAll('[data-delete-exam]').forEach(btn => {
                btn.addEventListener('click', () => this.deleteExam(btn.getAttribute('data-delete-exam')));
            });
            this.root.querySelectorAll('[data-quick-plan-exam]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const ex = this.state.exams.find(x => x.id === btn.getAttribute('data-quick-plan-exam'));
                    if (ex) {
                        this.openModal('plan', {
                            subject: ex.subject,
                            exam_id: ex.id,
                            title: `${ex.subject} ${ex.title || 'Exam'} Prep Plan`,
                            target_date: String(ex.exam_date).slice(0, 10),
                            priority: ex.priority
                        });
                    }
                });
            });

            this.root.querySelectorAll('[data-edit-plan]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const p = this.state.plans.find(x => x.id === btn.getAttribute('data-edit-plan'));
                    if (p) this.openModal('plan', p);
                });
            });
            this.root.querySelectorAll('[data-delete-plan]').forEach(btn => {
                btn.addEventListener('click', () => this.deletePlan(btn.getAttribute('data-delete-plan')));
            });
            this.root.querySelectorAll('[data-add-task-to-plan]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const p = this.state.plans.find(x => x.id === btn.getAttribute('data-add-task-to-plan'));
                    this.openModal('task', p ? { plan_id: p.id, subject: p.subject, target_date: p.target_date || this.state.selectedDate } : {});
                });
            });

            this.root.querySelectorAll('[data-toggle-task]').forEach(btn => {
                btn.addEventListener('click', () => this.toggleTaskStatus(btn.getAttribute('data-toggle-task')));
            });
            this.root.querySelectorAll('[data-toggle-task-stop]').forEach(el => {
                el.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.toggleTaskStatus(el.getAttribute('data-toggle-task-stop'));
                });
            });
            this.root.querySelectorAll('[data-edit-task]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const t = this.state.tasks.find(x => x.id === btn.getAttribute('data-edit-task'));
                    if (t) this.openModal('task', t);
                });
            });
            this.root.querySelectorAll('[data-delete-task]').forEach(btn => {
                btn.addEventListener('click', () => this.deleteTask(btn.getAttribute('data-delete-task')));
            });

            // Quick daily goal form
            const quickForm = this.root.querySelector('#planner-quick-daily-form');
            if (quickForm) {
                quickForm.addEventListener('submit', async (e) => {
                    e.preventDefault();
                    const titleEl = this.root.querySelector('#planner-quick-daily-title');
                    const subjEl = this.root.querySelector('#planner-quick-daily-subj');
                    const title = titleEl.value.trim();
                    const subject = (subjEl.value || 'General').trim();
                    if (!title) return;
                    try {
                        await this.apiFetch('/api/planner/tasks', {
                            method: 'POST',
                            body: {
                                title,
                                subject,
                                task_type: 'daily_goal',
                                is_daily_goal: true,
                                target_date: new Date().toISOString().slice(0, 10),
                                priority: 'high'
                            }
                        });
                        this.showToast('Daily study goal saved!');
                        this.track('Created Daily Goal');
                        await this.loadDashboard();
                    } catch (err) {
                        this.showToast(err.message, 'error');
                    }
                });
            }

            // Plan filters
            const subFilter = this.root.querySelector('#planner-filter-subject');
            if (subFilter) {
                subFilter.addEventListener('input', () => {
                    this.state.planFilterSubject = subFilter.value;
                    this.render();
                    const restored = this.root.querySelector('#planner-filter-subject');
                    if (restored) {
                        restored.focus();
                        restored.setSelectionRange(restored.value.length, restored.value.length);
                    }
                });
            }
            const statusFilter = this.root.querySelector('#planner-filter-status');
            if (statusFilter) {
                statusFilter.addEventListener('change', () => {
                    this.state.planFilterStatus = statusFilter.value;
                    this.render();
                });
            }

            // Calendar navigation & day selection
            this.root.querySelectorAll('[data-cal-view]').forEach(btn => {
                btn.addEventListener('click', () => {
                    this.state.calendarView = btn.getAttribute('data-cal-view');
                    this.render();
                });
            });
            this.root.querySelectorAll('[data-select-date]').forEach(cell => {
                cell.addEventListener('click', () => {
                    this.state.selectedDate = cell.getAttribute('data-select-date');
                    this.render();
                });
            });
            this.root.querySelectorAll('[data-add-task-date]').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.openModal('task', { target_date: btn.getAttribute('data-add-task-date') });
                });
            });
            this.root.querySelectorAll('[data-add-exam-date]').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    const ds = btn.getAttribute('data-add-exam-date');
                    this.openModal('exam', { exam_date: `${ds}T09:30` });
                });
            });

            const shiftAnchor = (days) => {
                const [y, m, d] = this.state.selectedDate.split('-').map(Number);
                const dt = new Date(Date.UTC(y, m - 1, d + days));
                this.state.selectedDate = dt.toISOString().slice(0, 10);
                this.render();
            };
            const prevBtn = this.root.querySelector('#cal-prev-btn');
            const nextBtn = this.root.querySelector('#cal-next-btn');
            const todayBtn = this.root.querySelector('#cal-today-btn');
            if (prevBtn) prevBtn.addEventListener('click', () => shiftAnchor(this.state.calendarView === 'monthly' ? -30 : this.state.calendarView === 'weekly' ? -7 : -1));
            if (nextBtn) nextBtn.addEventListener('click', () => shiftAnchor(this.state.calendarView === 'monthly' ? 30 : this.state.calendarView === 'weekly' ? 7 : 1));
            if (todayBtn) todayBtn.addEventListener('click', () => {
                this.state.selectedDate = new Date().toISOString().slice(0, 10);
                this.render();
            });

            // Reminders actions
            this.root.querySelectorAll('[data-reminder-read]').forEach(btn => {
                btn.addEventListener('click', async () => {
                    try {
                        await this.apiFetch(`/api/planner/reminders/${btn.getAttribute('data-reminder-read')}`, {
                            method: 'PATCH',
                            body: { is_read: true }
                        });
                        await this.loadDashboard();
                    } catch (err) { this.showToast(err.message, 'error'); }
                });
            });
            this.root.querySelectorAll('[data-reminder-dismiss]').forEach(btn => {
                btn.addEventListener('click', async () => {
                    try {
                        await this.apiFetch(`/api/planner/reminders/${btn.getAttribute('data-reminder-dismiss')}`, {
                            method: 'PATCH',
                            body: { is_dismissed: true }
                        });
                        this.showToast('Reminder dismissed');
                        await this.loadDashboard();
                    } catch (err) { this.showToast(err.message, 'error'); }
                });
            });
        }

        // ── CRUD Action Helpers ──────────────────────────────────
        async toggleTaskStatus(taskId) {
            const task = this.state.tasks.find(t => t.id === taskId);
            if (!task) return;
            const nextStatus = task.status === 'completed' ? 'pending' : 'completed';
            try {
                await this.apiFetch(`/api/planner/tasks/${taskId}`, {
                    method: 'PATCH',
                    body: { status: nextStatus }
                });
                this.showToast(nextStatus === 'completed' ? 'Topic marked completed!' : 'Marked back as pending');
                this.track(`Task ${nextStatus}`);
                await this.loadDashboard();
            } catch (err) {
                this.showToast(err.message, 'error');
            }
        }

        async deleteExam(id) {
            try {
                await this.apiFetch(`/api/planner/exams/${id}`, { method: 'DELETE' });
                this.showToast('Exam removed');
                await this.loadDashboard();
            } catch (err) { this.showToast(err.message, 'error'); }
        }

        async deletePlan(id) {
            try {
                await this.apiFetch(`/api/planner/plans/${id}`, { method: 'DELETE' });
                this.showToast('Study plan deleted');
                await this.loadDashboard();
            } catch (err) { this.showToast(err.message, 'error'); }
        }

        async deleteTask(id) {
            try {
                await this.apiFetch(`/api/planner/tasks/${id}`, { method: 'DELETE' });
                this.showToast('Task deleted');
                await this.loadDashboard();
            } catch (err) { this.showToast(err.message, 'error'); }
        }

        // ── Modal Dialogs ────────────────────────────────────────
        openModal(type, item = null) {
            document.querySelectorAll('.planner-modal-backdrop').forEach(el => el.remove());
            const isEdit = Boolean(item && item.id);
            const backdrop = document.createElement('div');
            backdrop.className = 'planner-modal-backdrop';

            let bodyHtml = '';
            if (type === 'exam') {
                const defaultDt = item?.exam_date
                    ? (item.exam_date.length >= 16 ? item.exam_date.slice(0, 16) : `${item.exam_date}T09:30`)
                    : `${this.state.selectedDate}T09:30`;
                bodyHtml = `
                    <h3 class="text-lg font-bold text-white font-display mb-4">${isEdit ? 'Edit Exam' : 'Schedule Upcoming Exam'}</h3>
                    <form id="planner-modal-form" class="space-y-3.5 text-xs">
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                                <label class="block text-slate-300 font-semibold mb-1">Subject *</label>
                                <input name="subject" list="planner-subjects-list" class="planner-input" value="${this.escapeHtml(item?.subject || '')}" placeholder="e.g. Operating Systems" required>
                            </div>
                            <div>
                                <label class="block text-slate-300 font-semibold mb-1">Exam Type / Title</label>
                                <input name="title" class="planner-input" value="${this.escapeHtml(item?.title || '')}" placeholder="e.g. Endsem / Midsem">
                            </div>
                        </div>
                        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div class="sm:col-span-2">
                                <label class="block text-slate-300 font-semibold mb-1">Exam Date & Time *</label>
                                <input name="exam_date" type="datetime-local" class="planner-input" value="${this.escapeHtml(defaultDt)}" required>
                            </div>
                            <div>
                                <label class="block text-slate-300 font-semibold mb-1">Priority</label>
                                <select name="priority" class="planner-input">
                                    ${['low', 'medium', 'high', 'critical'].map(p => `<option value="${p}" ${(item?.priority || 'high') === p ? 'selected' : ''}>${p.toUpperCase()}</option>`).join('')}
                                </select>
                            </div>
                        </div>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                                <label class="block text-slate-300 font-semibold mb-1">Remind Hours Before</label>
                                <input name="reminder_hours_before" type="number" min="1" max="720" class="planner-input" value="${item?.reminder_hours_before || 24}">
                            </div>
                            ${isEdit ? `
                                <div>
                                    <label class="block text-slate-300 font-semibold mb-1">Status</label>
                                    <select name="status" class="planner-input">
                                        ${['upcoming', 'completed', 'cancelled'].map(s => `<option value="${s}" ${item.status === s ? 'selected' : ''}>${s}</option>`).join('')}
                                    </select>
                                </div>
                            ` : ''}
                        </div>
                        <div>
                            <label class="block text-slate-300 font-semibold mb-1">Syllabus Units / Topics</label>
                            <textarea name="syllabus" rows="2" class="planner-input" placeholder="Deadlocks, Paging, CPU Scheduling...">${this.escapeHtml(item?.syllabus || '')}</textarea>
                        </div>
                        <div>
                            <label class="block text-slate-300 font-semibold mb-1">Notes</label>
                            <textarea name="notes" rows="2" class="planner-input" placeholder="Key formulas, PYQ years to revise...">${this.escapeHtml(item?.notes || '')}</textarea>
                        </div>
                        <div class="flex justify-end gap-2 pt-2">
                            <button type="button" data-close-modal class="px-4 py-2 rounded-xl bg-zinc-800 text-slate-300 font-bold">Cancel</button>
                            <button type="submit" class="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold">${isEdit ? 'Save Changes' : 'Create Exam'}</button>
                        </div>
                    </form>
                `;
            } else if (type === 'plan') {
                bodyHtml = `
                    <h3 class="text-lg font-bold text-white font-display mb-4">${isEdit ? 'Edit Study Plan' : 'Create Subject Study Plan'}</h3>
                    <form id="planner-modal-form" class="space-y-3.5 text-xs">
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                                <label class="block text-slate-300 font-semibold mb-1">Subject *</label>
                                <input name="subject" list="planner-subjects-list" class="planner-input" value="${this.escapeHtml(item?.subject || '')}" placeholder="e.g. DBMS" required>
                            </div>
                            <div>
                                <label class="block text-slate-300 font-semibold mb-1">Plan Title *</label>
                                <input name="title" class="planner-input" value="${this.escapeHtml(item?.title || '')}" placeholder="e.g. Endsem 7-Day Sprint" required>
                            </div>
                        </div>
                        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div>
                                <label class="block text-slate-300 font-semibold mb-1">Target Date</label>
                                <input name="target_date" type="date" class="planner-input" value="${this.escapeHtml(item?.target_date || this.state.selectedDate)}">
                            </div>
                            <div>
                                <label class="block text-slate-300 font-semibold mb-1">Daily Goal (mins)</label>
                                <input name="daily_goal_minutes" type="number" min="10" max="720" class="planner-input" value="${item?.daily_goal_minutes || 60}">
                            </div>
                            <div>
                                <label class="block text-slate-300 font-semibold mb-1">Priority</label>
                                <select name="priority" class="planner-input">
                                    ${['low', 'medium', 'high', 'critical'].map(p => `<option value="${p}" ${(item?.priority || 'medium') === p ? 'selected' : ''}>${p.toUpperCase()}</option>`).join('')}
                                </select>
                            </div>
                        </div>
                        <div>
                            <label class="block text-slate-300 font-semibold mb-1">Link to Upcoming Exam (optional)</label>
                            <select name="exam_id" class="planner-input">
                                <option value="">None</option>
                                ${this.state.exams.map(ex => `<option value="${ex.id}" ${item?.exam_id === ex.id ? 'selected' : ''}>${this.escapeHtml(ex.subject)} (${String(ex.exam_date).slice(0, 10)})</option>`).join('')}
                            </select>
                        </div>
                        <div>
                            <label class="block text-slate-300 font-semibold mb-1">Study Strategy / Notes</label>
                            <textarea name="notes" rows="2" class="planner-input">${this.escapeHtml(item?.notes || '')}</textarea>
                        </div>
                        <div class="flex justify-end gap-2 pt-2">
                            <button type="button" data-close-modal class="px-4 py-2 rounded-xl bg-zinc-800 text-slate-300 font-bold">Cancel</button>
                            <button type="submit" class="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold">${isEdit ? 'Update Plan' : 'Save Plan'}</button>
                        </div>
                    </form>
                `;
            } else if (type === 'task') {
                bodyHtml = `
                    <h3 class="text-lg font-bold text-white font-display mb-4">${isEdit ? 'Edit Study Topic / Task' : 'Add Topic, Task or Daily Goal'}</h3>
                    <form id="planner-modal-form" class="space-y-3.5 text-xs">
                        <div>
                            <label class="block text-slate-300 font-semibold mb-1">Task / Topic Title *</label>
                            <input name="title" class="planner-input" value="${this.escapeHtml(item?.title || '')}" placeholder="e.g. Revise Normalization & BCNF + 2024 PYQ" required>
                        </div>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                                <label class="block text-slate-300 font-semibold mb-1">Subject *</label>
                                <input name="subject" list="planner-subjects-list" class="planner-input" value="${this.escapeHtml(item?.subject || '')}" required>
                            </div>
                            <div>
                                <label class="block text-slate-300 font-semibold mb-1">Study Plan (optional)</label>
                                <select name="plan_id" class="planner-input">
                                    <option value="">Standalone Task</option>
                                    ${this.state.plans.map(p => `<option value="${p.id}" ${item?.plan_id === p.id ? 'selected' : ''}>${this.escapeHtml(p.subject)}: ${this.escapeHtml(p.title)}</option>`).join('')}
                                </select>
                            </div>
                        </div>
                        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div>
                                <label class="block text-slate-300 font-semibold mb-1">Target Date *</label>
                                <input name="target_date" type="date" class="planner-input" value="${this.escapeHtml(item?.target_date || this.state.selectedDate)}" required>
                            </div>
                            <div>
                                <label class="block text-slate-300 font-semibold mb-1">Priority</label>
                                <select name="priority" class="planner-input">
                                    ${['low', 'medium', 'high', 'critical'].map(p => `<option value="${p}" ${(item?.priority || 'medium') === p ? 'selected' : ''}>${p.toUpperCase()}</option>`).join('')}
                                </select>
                            </div>
                            <div>
                                <label class="block text-slate-300 font-semibold mb-1">Est. Minutes</label>
                                <input name="estimated_minutes" type="number" min="5" max="600" class="planner-input" value="${item?.estimated_minutes || 30}">
                            </div>
                        </div>
                        <div class="flex items-center gap-2 pt-1">
                            <input type="checkbox" id="modal-is-daily" name="is_daily_goal" ${item?.is_daily_goal ? 'checked' : ''} class="rounded">
                            <label for="modal-is-daily" class="text-slate-300 font-semibold">Pin to Daily Study Goals checklist</label>
                        </div>
                        <div class="flex justify-end gap-2 pt-2">
                            <button type="button" data-close-modal class="px-4 py-2 rounded-xl bg-zinc-800 text-slate-300 font-bold">Cancel</button>
                            <button type="submit" class="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold">${isEdit ? 'Save Changes' : 'Add Task'}</button>
                        </div>
                    </form>
                `;
            } else if (type === 'reminder') {
                const defaultRem = `${this.state.selectedDate}T18:00`;
                bodyHtml = `
                    <h3 class="text-lg font-bold text-white font-display mb-4">Create Personalized Reminder</h3>
                    <form id="planner-modal-form" class="space-y-3.5 text-xs">
                        <div>
                            <label class="block text-slate-300 font-semibold mb-1">Reminder Title *</label>
                            <input name="title" class="planner-input" placeholder="e.g. Solve DAA 2022 Endsem before 9 PM" required>
                        </div>
                        <div>
                            <label class="block text-slate-300 font-semibold mb-1">Remind Date & Time *</label>
                            <input name="remind_at" type="datetime-local" class="planner-input" value="${defaultRem}" required>
                        </div>
                        <div>
                            <label class="block text-slate-300 font-semibold mb-1">Message / Details</label>
                            <textarea name="message" rows="2" class="planner-input" placeholder="Optional study note or link reminder..."></textarea>
                        </div>
                        <div class="flex justify-end gap-2 pt-2">
                            <button type="button" data-close-modal class="px-4 py-2 rounded-xl bg-zinc-800 text-slate-300 font-bold">Cancel</button>
                            <button type="submit" class="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold">Save Reminder</button>
                        </div>
                    </form>
                `;
            }

            backdrop.innerHTML = `<div class="planner-modal-card p-6">${bodyHtml}</div>`;
            document.body.appendChild(backdrop);

            backdrop.addEventListener('click', (e) => {
                if (e.target === backdrop || e.target.closest('[data-close-modal]')) backdrop.remove();
            });

            const form = backdrop.querySelector('#planner-modal-form');
            form.addEventListener('submit', async (e) => {
                e.preventDefault();
                const submitBtn = form.querySelector('button[type="submit"]');
                submitBtn.disabled = true;
                const fd = new FormData(form);
                const payload = Object.fromEntries(fd.entries());

                if (type === 'exam') {
                    payload.exam_date = new Date(payload.exam_date).toISOString();
                    payload.reminder_hours_before = parseInt(payload.reminder_hours_before || '24', 10);
                } else if (type === 'plan') {
                    payload.daily_goal_minutes = parseInt(payload.daily_goal_minutes || '60', 10);
                    if (!payload.exam_id) payload.exam_id = null;
                    if (!payload.target_date) payload.target_date = null;
                } else if (type === 'task') {
                    payload.estimated_minutes = parseInt(payload.estimated_minutes || '30', 10);
                    payload.is_daily_goal = Boolean(form.querySelector('#modal-is-daily')?.checked);
                    if (!payload.plan_id) payload.plan_id = null;
                } else if (type === 'reminder') {
                    payload.remind_at = new Date(payload.remind_at).toISOString();
                }

                const endpointMap = {
                    exam: isEdit ? `/api/planner/exams/${item.id}` : '/api/planner/exams',
                    plan: isEdit ? `/api/planner/plans/${item.id}` : '/api/planner/plans',
                    task: isEdit ? `/api/planner/tasks/${item.id}` : '/api/planner/tasks',
                    reminder: '/api/planner/reminders'
                };

                try {
                    await this.apiFetch(endpointMap[type], {
                        method: isEdit ? 'PATCH' : 'POST',
                        body: payload
                    });
                    backdrop.remove();
                    this.showToast(`${type.charAt(0).toUpperCase() + type.slice(1)} saved to database!`);
                    this.track(`${isEdit ? 'Updated' : 'Created'} ${type}`);
                    await this.loadDashboard();
                } catch (err) {
                    submitBtn.disabled = false;
                    this.showToast(err.message, 'error');
                }
            });
        }
    }

    function bootPlanner() {
        const root = document.getElementById('study-planner-root');
        if (!root || window.studyPlannerApp) return;
        window.studyPlannerApp = new StudyPlannerApp(root);
        window.studyPlannerApp.init();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', bootPlanner);
    } else {
        bootPlanner();
    }
})();
