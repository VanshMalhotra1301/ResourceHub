/**
 * Skills Seekers DSA Academy - Interactive Frontend Controller
 * Database-backed progress, multi-track curriculum, concept lessons, DSA Lab simulations,
 * guided 9-step problem solver, progressive hints, and explainable recommendations.
 */
(function () {
    'use strict';

    function escapeHtml(str) {
        if (str === null || str === undefined) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    const STATUS_LABELS = {
        not_started: { label: 'Not Started', cls: 'bg-white/5 border-white/10 text-slate-400' },
        in_progress: { label: 'In Progress', cls: 'bg-indigo-500/15 border-indigo-500/35 text-indigo-300' },
        attempted: { label: 'Attempted', cls: 'bg-amber-500/15 border-amber-500/35 text-amber-300' },
        completed: { label: 'Completed', cls: 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300' },
        solved: { label: 'Solved', cls: 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300' },
        needs_revision: { label: 'Needs Revision', cls: 'bg-rose-500/15 border-rose-500/35 text-rose-300' }
    };

    class DSAAcademyApp {
        constructor(rootEl) {
            this.root = rootEl;
            this.state = {
                view: 'overview', // overview | topic | problem
                subTab: 'roadmap', // roadmap | problems | analytics
                activeTrackSlug: 'complete-roadmap',
                phaseFilter: '',
                difficultyFilter: '',
                statusFilter: '',
                bookmarkedOnly: false,
                searchQuery: '',
                loading: true,
                error: null,
                errorCode: null,
                errorStatus: null,
                overview: null,
                topicDetail: null,
                problemDetail: null,
                revealedHintsCount: 0,
                showBruteForce: false,
                showOptimalHint: false,
                expandedPhases: new Set([0, 1]),
                celebrateTopicSlug: null
            };
            this.activeSimPlayer = null;
            this.searchDebounce = null;
            this.bindRootDelegation();
        }

        showToast(msg, type = 'success') {
            if (typeof window.showToast === 'function') {
                window.showToast(msg, type, 4000);
            }
        }

        getToken() {
            return sessionStorage.getItem('ss_token') || '';
        }

        async tryRefreshToken() {
            const rt = sessionStorage.getItem('ss_refresh_token');
            if (!rt) return null;
            try {
                const res = await fetch('/api/auth/refresh', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ refresh_token: rt })
                });
                const data = await res.json().catch(() => ({}));
                if (res.ok && data.success && data.session?.access_token) {
                    sessionStorage.setItem('ss_token', data.session.access_token);
                    if (data.session.refresh_token) sessionStorage.setItem('ss_refresh_token', data.session.refresh_token);
                    return data.session.access_token;
                }
            } catch (e) { /* ignore */ }
            return null;
        }

        async apiFetch(url, { method = 'GET', body = null, requireAuth = false } = {}) {
            if (window.ssSessionReadyPromise) {
                try { await window.ssSessionReadyPromise; } catch (e) { /* ignore */ }
            }
            let token = this.getToken();
            if (requireAuth && !token) {
                token = await this.tryRefreshToken();
            }
            if (requireAuth && !token) {
                const err = new Error('Please sign in to save your DSA progress to your database profile.');
                err.code = 'NO_TOKEN';
                err.status = 401;
                throw err;
            }

            const makeHeaders = (tk) => {
                const h = {};
                if (tk) h['Authorization'] = `Bearer ${tk}`;
                if (body !== null) h['Content-Type'] = 'application/json';
                return h;
            };

            let res = await fetch(url, {
                method,
                headers: makeHeaders(token),
                body: body !== null ? JSON.stringify(body) : null
            });

            if (res.status === 401 && token) {
                const refreshed = await this.tryRefreshToken();
                if (refreshed) {
                    res = await fetch(url, {
                        method,
                        headers: makeHeaders(refreshed),
                        body: body !== null ? JSON.stringify(body) : null
                    });
                }
            }

            const data = await res.json().catch(() => ({}));
            if (!res.ok) {
                const err = new Error(data.error || `Request failed (${res.status})`);
                err.code = data.code || `HTTP_${res.status}`;
                err.status = res.status;
                throw err;
            }
            return data;
        }

        syncHashRoute(type, slug) {
            if (type === 'overview') {
                history.replaceState(null, '', '#overview');
            } else if (type && slug) {
                history.replaceState(null, '', `#${type}=${encodeURIComponent(slug)}`);
            }
        }

        parseInitialHash() {
            const h = (window.location.hash || '').replace(/^#/, '');
            if (h.startsWith('topic=')) return { view: 'topic', slug: decodeURIComponent(h.slice(6)) };
            if (h.startsWith('problem=')) return { view: 'problem', slug: decodeURIComponent(h.slice(8)) };
            return { view: 'overview', slug: null };
        }

        async init() {
            const route = this.parseInitialHash();
            await this.loadOverview();
            if (route.view === 'topic' && route.slug) {
                await this.openTopic(route.slug);
            } else if (route.view === 'problem' && route.slug) {
                await this.openProblem(route.slug);
            }
        }

        async loadOverview({ trackSlug = this.state.activeTrackSlug, keepView = false } = {}) {
            if (!keepView) this.state.view = 'overview';
            this.state.loading = !this.state.overview;
            this.state.error = null;
            this.state.errorCode = null;
            this.state.errorStatus = null;
            if (!this.state.overview) this.render();

            try {
                const params = new URLSearchParams();
                if (trackSlug) params.set('track', trackSlug);
                if (this.state.phaseFilter !== '') params.set('phase', this.state.phaseFilter);
                if (this.state.difficultyFilter) params.set('difficulty', this.state.difficultyFilter);
                if (this.state.statusFilter) params.set('status', this.state.statusFilter);
                if (this.state.bookmarkedOnly) params.set('bookmarked', '1');
                if (this.state.searchQuery.trim()) params.set('q', this.state.searchQuery.trim());

                const data = await this.apiFetch(`/api/dsa/overview?${params.toString()}`);
                this.state.overview = data;
                this.state.activeTrackSlug = data.activeTrack?.slug || trackSlug;
                this.state.loading = false;
                if (!keepView) this.syncHashRoute('overview');
                this.render();
            } catch (err) {
                this.state.loading = false;
                this.state.error = err.message;
                this.state.errorCode = err.code;
                this.state.errorStatus = err.status || null;
                this.render();
            }
        }

        async openTopic(slug) {
            this.state.loading = true;
            this.state.error = null;
            this.render();
            try {
                const data = await this.apiFetch(`/api/dsa/topics/${encodeURIComponent(slug)}`);
                this.state.view = 'topic';
                this.state.topicDetail = data;
                this.state.loading = false;
                this.syncHashRoute('topic', slug);
                this.render();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } catch (err) {
                this.state.loading = false;
                this.showToast(err.message, 'error');
                this.state.view = 'overview';
                this.render();
            }
        }

        async openProblem(slug) {
            this.state.loading = true;
            this.state.error = null;
            this.render();
            try {
                const data = await this.apiFetch(`/api/dsa/problems/${encodeURIComponent(slug)}`);
                this.state.view = 'problem';
                this.state.problemDetail = data.problem;
                this.state.revealedHintsCount = data.problem?.userProgress?.hints_used || 0;
                this.state.showBruteForce = false;
                this.state.showOptimalHint = false;
                this.state.loading = false;
                this.syncHashRoute('problem', slug);
                this.render();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } catch (err) {
                this.state.loading = false;
                this.showToast(err.message, 'error');
                this.state.view = 'overview';
                this.render();
            }
        }

        requireAuthPrompt() {
            this.showToast('Please sign in first to persist your DSA Academy progress.', 'warning');
        }

        async saveTopicProgress(slug, payload, toastMsg = 'Topic progress saved!') {
            if (!this.getToken()) {
                this.requireAuthPrompt();
                return;
            }
            try {
                const res = await this.apiFetch(`/api/dsa/topics/${encodeURIComponent(slug)}/progress`, {
                    method: 'PUT',
                    body: payload,
                    requireAuth: true
                });
                if (this.state.topicDetail && this.state.topicDetail.topic.slug === slug) {
                    this.state.topicDetail.topic.userProgress = res.item;
                }
                if (payload.status === 'completed' || payload.lesson_completed) {
                    this.state.celebrateTopicSlug = slug;
                }
                this.showToast(toastMsg, 'success');
                await this.loadOverview({ keepView: true });
                if (this.state.view === 'topic') {
                    await this.openTopic(slug);
                }
            } catch (err) {
                if (err.status === 401 && typeof window.reauthenticateSession === 'function') {
                    window.reauthenticateSession();
                    return;
                }
                this.showToast(err.message, 'error');
            }
        }

        async saveProblemProgress(slug, payload, toastMsg = 'Progress updated!') {
            if (!this.getToken()) {
                this.requireAuthPrompt();
                return;
            }
            try {
                const res = await this.apiFetch(`/api/dsa/problems/${encodeURIComponent(slug)}/progress`, {
                    method: 'PUT',
                    body: payload,
                    requireAuth: true
                });
                if (this.state.problemDetail && this.state.problemDetail.slug === slug) {
                    this.state.problemDetail.userProgress = res.item;
                }
                if (toastMsg) this.showToast(toastMsg, 'success');
                await this.loadOverview({ keepView: true });
                if (this.state.view === 'topic' && this.state.topicDetail?.topic?.slug) {
                    const refreshedTopic = await this.apiFetch(`/api/dsa/topics/${encodeURIComponent(this.state.topicDetail.topic.slug)}`);
                    this.state.topicDetail = refreshedTopic;
                    this.render();
                } else if (this.state.view === 'problem') {
                    this.render();
                }
            } catch (err) {
                if (err.status === 401 && typeof window.reauthenticateSession === 'function') {
                    window.reauthenticateSession();
                    return;
                }
                this.showToast(err.message, 'error');
            }
        }

        async savePreferences(payload) {
            if (!this.getToken()) {
                this.requireAuthPrompt();
                return;
            }
            try {
                await this.apiFetch('/api/dsa/preferences', {
                    method: 'PUT',
                    body: payload,
                    requireAuth: true
                });
                this.showToast('Study goals updated in database!', 'success');
                await this.loadOverview({ trackSlug: payload.active_track_slug || this.state.activeTrackSlug });
            } catch (err) {
                this.showToast(err.message, 'error');
            }
        }

        // ── Render Helpers ────────────────────────────────────────────────────
        renderStatusPill(status) {
            const cfg = STATUS_LABELS[status] || STATUS_LABELS.not_started;
            return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${cfg.cls}">${escapeHtml(cfg.label)}</span>`;
        }

        renderDiffBadge(diff) {
            const cls = diff === 'Easy' ? 'diff-badge-easy' : diff === 'Medium' ? 'diff-badge-medium' : 'diff-badge-hard';
            return `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold ${cls}">${escapeHtml(diff)}</span>`;
        }

        renderLoading() {
            return `
                <div class="academy-glass p-12 text-center space-y-4">
                    <div class="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-300 text-2xl animate-pulse">
                        <i class="ph-fill ph-graduation-cap"></i>
                    </div>
                    <h2 class="text-xl font-display font-bold text-white">Loading Skills Seekers DSA Academy...</h2>
                    <p class="text-sm text-slate-400">Preparing your structured curriculum, visual labs, and personalized progress.</p>
                </div>`;
        }

        renderError() {
            const isMigration = this.state.errorCode === 'DSA_MIGRATION_REQUIRED';
            return `
                <div class="academy-glass p-8 border border-rose-500/30 space-y-4">
                    <div class="flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <span class="px-3 py-1 rounded-full text-xs font-bold bg-rose-500/15 text-rose-300 border border-rose-500/30">DSA Academy Notice</span>
                            <h2 class="text-2xl font-display font-bold text-white mt-3">Unable to load DSA Academy</h2>
                            <p class="text-sm text-amber-300 mt-1">${escapeHtml(this.state.error || 'Unknown error')}</p>
                            ${isMigration ? `<p class="text-xs text-slate-400 mt-2">Apply <code>db/migrations/003_dsa_academy.sql</code> and <code>db/migrations/004_dsa_catalog_seed.sql</code> in Supabase SQL Editor.</p>` : ''}
                        </div>
                        <button data-action="reload-overview" class="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-bold hover:bg-indigo-500 cursor-pointer">
                            Retry
                        </button>
                    </div>
                </div>`;
        }

        renderHeroAndStats(ov) {
            const sum = ov.summary;
            const authBanner = ov.authenticated ? '' : `
                <div class="rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                    <div class="flex items-center gap-2.5 text-xs sm:text-sm text-amber-200">
                        <i class="ph-fill ph-lock-key-open text-lg text-amber-400"></i>
                        <span><strong>Guest Preview Mode:</strong> Browse all 36 lessons &amp; 190 verified problems freely. Sign in to save solved problems, notes, bookmarks, and revision queues.</span>
                    </div>
                    <a href="/login" class="px-4 py-1.5 rounded-full bg-amber-400 text-black text-xs font-bold hover:bg-amber-300 transition">Sign In to Track Progress →</a>
                </div>`;

            const continueBtn = ov.continueLearning
                ? `<button data-open-topic="${escapeHtml(ov.continueLearning.slug)}" class="px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-sm font-bold shadow-lg shadow-indigo-500/25 hover:brightness-110 transition flex items-center gap-2 cursor-pointer">
                    <i class="ph-fill ph-play-circle text-lg"></i> Continue Learning: ${escapeHtml(ov.continueLearning.title)}
                   </button>`
                : '';

            const nextProbBtn = ov.recommendedNextProblem
                ? `<button data-open-problem="${escapeHtml(ov.recommendedNextProblem.slug)}" class="px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-slate-100 text-sm font-semibold hover:bg-white/10 transition flex items-center gap-2 cursor-pointer">
                    <i class="ph-fill ph-target text-cyan-400 text-lg"></i> Recommended Next: ${escapeHtml(ov.recommendedNextProblem.title)}
                   </button>`
                : '';

            const ds = sum.difficultyStats;
            const diffBar = (label, dObj, colorCls) => {
                const pct = dObj.total > 0 ? Math.round((dObj.solved / dObj.total) * 100) : 0;
                return `
                    <div class="space-y-1">
                        <div class="flex justify-between text-xs font-mono">
                            <span class="text-slate-300 font-semibold">${label}</span>
                            <span class="text-slate-400">${dObj.solved} / ${dObj.total}</span>
                        </div>
                        <div class="h-2 rounded-full bg-white/5 overflow-hidden">
                            <div class="h-full ${colorCls} rounded-full transition-all" style="width:${pct}%"></div>
                        </div>
                    </div>`;
            };

            return `
                <div class="space-y-6">
                    ${authBanner}

                    <div class="academy-glass p-6 sm:p-8 relative overflow-hidden">
                        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                            <div class="lg:col-span-8 space-y-4">
                                <div class="inline-flex flex-wrap items-center gap-2">
                                    <span class="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider">
                                        <i class="ph-fill ph-graduation-cap"></i> Skills Seekers DSA Academy
                                    </span>
                                    <span class="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 text-xs font-mono">
                                        ${sum.totalTopics} Topics • ${sum.totalCatalogProblems} Verified Problems
                                    </span>
                                    <span class="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono">
                                        🔥 ${sum.currentStreak} Day Streak
                                    </span>
                                </div>

                                <h2 class="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight leading-tight">
                                    Structured DSA Roadmap from <span class="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-cyan-300 to-indigo-400">Foundations to Interview Mastery</span>
                                </h2>
                                <p class="text-sm sm:text-base text-slate-300 font-light max-w-3xl">
                                    Learn concepts first with step-by-step intuition, animated DSA Lab walkthroughs, progressive hints, and verified external practice across curated tracks — without duplicated sheets or guesswork.
                                </p>

                                <div class="flex flex-wrap gap-3 pt-1">
                                    ${continueBtn}
                                    ${nextProbBtn}
                                    <a href="/dsa" class="px-4 py-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-sm font-bold hover:bg-cyan-500/20 transition flex items-center gap-2">
                                        <i class="ph-fill ph-circles-three-plus"></i> Open Visual DSA Lab
                                    </a>
                                </div>
                            </div>

                            <div class="lg:col-span-4 rounded-2xl bg-black/45 border border-white/10 p-5 space-y-4">
                                <div class="flex items-end justify-between">
                                    <div>
                                        <div class="text-xs uppercase tracking-wider font-bold text-slate-400">${escapeHtml(ov.activeTrack.shortTitle)}</div>
                                        <div class="text-3xl font-display font-extrabold text-white mt-0.5">${sum.activeTrackCompletionPct}%</div>
                                    </div>
                                    <div class="text-right text-xs font-mono text-slate-300">
                                        <div><strong class="text-emerald-400">${sum.activeTrackSolved}</strong> / ${sum.activeTrackTotal} Solved</div>
                                        <div class="text-slate-400">${sum.completedTopics} / ${sum.totalTopics} Topics Done</div>
                                    </div>
                                </div>

                                <div class="space-y-2.5">
                                    ${diffBar('Easy', ds.Easy, 'bg-emerald-400')}
                                    ${diffBar('Medium', ds.Medium, 'bg-amber-400')}
                                    ${diffBar('Hard', ds.Hard, 'bg-rose-400')}
                                </div>

                                <div class="pt-2 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                                    <span>Daily Target: <strong class="text-white">${ov.preferences.dailyProblemTarget} prob / ${ov.preferences.dailyMinutesTarget}m</strong></span>
                                    <span>Today: <strong class="text-emerald-300">${sum.todaySolvedCount}</strong> done</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>`;
        }

        renderTrackSelector(ov) {
            const pills = ov.tracks.map(tr => {
                const active = tr.slug === ov.activeTrack.slug;
                return `
                    <button data-select-track="${escapeHtml(tr.slug)}" class="academy-track-pill ${active ? 'active' : ''}">
                        <span>${escapeHtml(tr.shortTitle)}</span>
                        <span class="text-[11px] font-mono opacity-80 px-1.5 py-0.5 rounded bg-black/25">${tr.solvedCount}/${tr.totalProblems}</span>
                    </button>`;
            }).join('');

            return `
                <div class="academy-glass p-5 sm:p-6 space-y-4">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <h3 class="text-lg font-display font-bold text-white">Curated Learning &amp; Interview Tracks</h3>
                            <p class="text-xs text-slate-400 mt-0.5">${escapeHtml(ov.activeTrack.subtitle)}</p>
                        </div>
                        <span class="px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-xs font-bold">${escapeHtml(ov.activeTrack.targetAudience)}</span>
                    </div>

                    <div class="flex flex-wrap gap-2.5">${pills}</div>

                    <p class="text-[11px] text-slate-500 border-t border-white/5 pt-3 flex items-center gap-1.5">
                        <i class="ph-fill ph-shield-check text-emerald-400"></i>
                        <span>${escapeHtml(ov.activeTrack.sourceNote)} Shared verified problem catalogue avoids cross-sheet duplicates.</span>
                    </p>
                </div>`;
        }

        renderSmartRecommendationsStrip(ov) {
            if (!ov.recommendations || !ov.recommendations.length) return '';
            const cards = ov.recommendations.slice(0, 3).map(rec => {
                const attr = rec.targetType === 'topic'
                    ? `data-open-topic="${escapeHtml(rec.targetSlug)}"`
                    : `data-open-problem="${escapeHtml(rec.targetSlug)}"`;
                return `
                    <div class="rounded-2xl bg-black/35 border border-white/10 p-4 flex flex-col justify-between gap-3 hover:border-indigo-400/40 transition">
                        <div class="space-y-1.5">
                            <div class="flex items-center justify-between gap-2">
                                <span class="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/25">${escapeHtml(rec.category)}</span>
                                ${rec.badge ? `<span class="text-[10px] font-mono text-slate-400">${escapeHtml(rec.badge)}</span>` : ''}
                            </div>
                            <h4 class="text-sm font-bold text-white">${escapeHtml(rec.title)}</h4>
                            <p class="text-xs text-slate-400 leading-relaxed">${escapeHtml(rec.reason)}</p>
                        </div>
                        <div class="flex flex-wrap items-center gap-2 pt-1">
                            <button ${attr} class="text-xs font-bold text-cyan-300 hover:text-cyan-200 cursor-pointer flex items-center gap-1">
                                Open ${rec.targetType === 'topic' ? 'Lesson' : 'Guided Problem'} <i class="ph-bold ph-arrow-right"></i>
                            </button>
                            ${rec.dsaLabPath ? `<a href="${escapeHtml(rec.dsaLabPath)}" class="ml-auto text-[11px] font-semibold text-amber-300 hover:underline">DSA Lab ↗</a>` : ''}
                        </div>
                    </div>`;
            }).join('');

            return `
                <div class="academy-glass p-5 sm:p-6 space-y-4">
                    <div class="flex items-center justify-between">
                        <h3 class="text-base sm:text-lg font-display font-bold text-white flex items-center gap-2">
                            <i class="ph-fill ph-sparkle text-amber-400"></i> Smart Recommendations &amp; Next Actions
                        </h3>
                        <button data-switch-tab="analytics" class="text-xs font-bold text-indigo-400 hover:underline cursor-pointer">View Revision Queue &amp; Plan →</button>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">${cards}</div>
                </div>`;
        }

        renderRoadmapTab(ov) {
            const phasesHtml = ov.phases.map((ph, idx) => {
                const topicsInPhase = ov.topicSummaries.filter(t => t.phase === ph.phase);
                const doneInPhase = topicsInPhase.filter(t => t.userProgress?.status === 'completed' || t.completionPct === 100).length;
                const isExpanded = this.state.expandedPhases.has(ph.phase);

                const topicCards = topicsInPhase.map(t => {
                    const isComp = t.userProgress?.status === 'completed' || (t.problemCount > 0 && t.solvedCount === t.problemCount && t.userProgress?.lesson_completed);
                    const flashCls = this.state.celebrateTopicSlug === t.slug ? 'topic-completed-flash' : '';
                    const prereqNote = t.prerequisitesSatisfied
                        ? `<span class="text-[10px] font-bold text-emerald-300">Prerequisites Ready</span>`
                        : `<span class="text-[10px] font-bold text-amber-300" title="Finish prerequisite topics first for smoothest progression">Prereqs: ${t.missingPrerequisites.length} pending</span>`;

                    return `
                        <div class="topic-node-card ${isComp ? 'completed' : ''} ${flashCls} flex flex-col justify-between gap-3">
                            <div class="space-y-2">
                                <div class="flex items-start justify-between gap-2">
                                    <span class="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-white/5 text-slate-400">#${t.sortOrder} • ${escapeHtml(t.level)}</span>
                                    ${this.renderStatusPill(t.userProgress?.status || (t.completionPct > 0 ? 'in_progress' : 'not_started'))}
                                </div>
                                <h4 class="text-base font-display font-bold text-white leading-snug">${escapeHtml(t.title)}</h4>
                                <p class="text-xs text-slate-400 line-clamp-2">${escapeHtml(t.summary)}</p>
                            </div>

                            <div class="space-y-2 pt-2 border-t border-white/5">
                                <div class="flex items-center justify-between text-[11px] font-mono">
                                    <span>${t.solvedCount}/${t.problemCount} solved</span>
                                    ${prereqNote}
                                </div>
                                <div class="h-1.5 rounded-full bg-white/5 overflow-hidden">
                                    <div class="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full" style="width:${t.completionPct}%"></div>
                                </div>
                                <div class="flex flex-wrap items-center gap-2 pt-1">
                                    <button data-open-topic="${escapeHtml(t.slug)}" class="flex-1 px-3 py-1.5 rounded-lg bg-indigo-600/80 hover:bg-indigo-500 text-white text-xs font-bold transition cursor-pointer">
                                        Open Lesson →
                                    </button>
                                    ${t.dsaLabPath ? `<a href="${escapeHtml(t.dsaLabPath)}" class="px-2.5 py-1.5 rounded-lg bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-[11px] font-bold hover:bg-cyan-500/25" title="${escapeHtml(t.dsaLabLabel)}">DSA Lab ↗</a>` : ''}
                                </div>
                            </div>
                        </div>`;
                }).join('');

                return `
                    <div>
                        <div class="roadmap-phase-card p-5 sm:p-6">
                            <button data-toggle-phase="${ph.phase}" class="w-full flex flex-wrap items-center justify-between gap-4 text-left cursor-pointer">
                                <div class="space-y-1">
                                    <div class="flex items-center gap-2.5">
                                        <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/35">${escapeHtml(ph.badge)}</span>
                                        <span class="text-xs font-mono text-slate-400 uppercase">${escapeHtml(ph.level)}</span>
                                    </div>
                                    <h3 class="text-xl font-display font-bold text-white">${escapeHtml(ph.title)}</h3>
                                    <p class="text-xs sm:text-sm text-slate-400">${escapeHtml(ph.description)}</p>
                                </div>
                                <div class="flex items-center gap-4">
                                    <div class="text-right font-mono">
                                        <div class="text-sm font-bold text-white">${doneInPhase} / ${topicsInPhase.length} Topics</div>
                                        <div class="text-[11px] text-slate-500">${isExpanded ? 'Collapse' : 'Expand Phase'}</div>
                                    </div>
                                    <i class="ph-bold ph-caret-${isExpanded ? 'up' : 'down'} text-slate-400 text-lg"></i>
                                </div>
                            </button>

                            ${isExpanded ? `<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">${topicCards}</div>` : ''}
                        </div>
                        ${idx < ov.phases.length - 1 ? '<div class="roadmap-connector"></div>' : ''}
                    </div>`;
            }).join('');

            return `<div class="space-y-1">${phasesHtml}</div>`;
        }

        renderProblemsTab(ov) {
            const filtersHtml = `
                <div class="academy-glass p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 items-center">
                    <input id="dsa-search-input" type="text" value="${escapeHtml(this.state.searchQuery)}" placeholder="Search problems or patterns..." class="lg:col-span-2 rounded-xl bg-black/50 border border-white/10 px-3.5 py-2 text-xs text-white focus:border-indigo-400 outline-none" />
                    <select id="dsa-phase-filter" class="rounded-xl bg-black/50 border border-white/10 px-3 py-2 text-xs text-slate-200">
                        <option value="">All Phases</option>
                        ${ov.phases.map(p => `<option value="${p.phase}" ${String(this.state.phaseFilter) === String(p.phase) ? 'selected' : ''}>Phase ${p.phase}</option>`).join('')}
                    </select>
                    <select id="dsa-diff-filter" class="rounded-xl bg-black/50 border border-white/10 px-3 py-2 text-xs text-slate-200">
                        <option value="">All Difficulties</option>
                        <option value="Easy" ${this.state.difficultyFilter === 'Easy' ? 'selected' : ''}>Easy</option>
                        <option value="Medium" ${this.state.difficultyFilter === 'Medium' ? 'selected' : ''}>Medium</option>
                        <option value="Hard" ${this.state.difficultyFilter === 'Hard' ? 'selected' : ''}>Hard</option>
                    </select>
                    <select id="dsa-status-filter" class="rounded-xl bg-black/50 border border-white/10 px-3 py-2 text-xs text-slate-200">
                        <option value="">All Statuses</option>
                        <option value="not_started" ${this.state.statusFilter === 'not_started' ? 'selected' : ''}>Not Started</option>
                        <option value="attempted" ${this.state.statusFilter === 'attempted' ? 'selected' : ''}>Attempted</option>
                        <option value="solved" ${this.state.statusFilter === 'solved' ? 'selected' : ''}>Solved</option>
                        <option value="needs_revision" ${this.state.statusFilter === 'needs_revision' ? 'selected' : ''}>Needs Revision</option>
                    </select>
                    <label class="flex items-center gap-2 text-xs text-slate-300 cursor-pointer justify-end">
                        <input id="dsa-bm-filter" type="checkbox" ${this.state.bookmarkedOnly ? 'checked' : ''} class="accent-amber-400" />
                        <span>Bookmarked</span>
                    </label>
                </div>`;

            const rows = (ov.problems || []).map((pr, idx) => {
                const up = pr.userProgress || {};
                const st = up.status || 'not_started';
                const bm = Boolean(up.is_bookmarked);
                return `
                    <div class="rounded-2xl border border-white/10 bg-slate-950/70 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:border-indigo-400/35 transition">
                        <div class="space-y-1.5 flex-1">
                            <div class="flex flex-wrap items-center gap-2">
                                <span class="text-xs font-mono text-slate-500">#${pr.trackPosition || (idx + 1)}</span>
                                ${this.renderDiffBadge(pr.difficulty)}
                                <span class="text-[11px] px-2 py-0.5 rounded bg-white/5 border border-white/10 text-slate-300">${escapeHtml(pr.patternTag)}</span>
                                <span class="text-[11px] px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">${escapeHtml(pr.platform)}</span>
                            </div>
                            <h4 class="text-base font-bold text-white">${escapeHtml(pr.title)}</h4>
                            <p class="text-xs text-slate-400">${escapeHtml(pr.learningObjective)}</p>
                        </div>

                        <div class="flex flex-wrap items-center gap-2.5 shrink-0">
                            <button data-toggle-bookmark="${escapeHtml(pr.slug)}" data-bm="${bm ? '1' : '0'}" class="px-2.5 py-1.5 rounded-lg border ${bm ? 'border-amber-400/50 bg-amber-500/15 text-amber-300' : 'border-white/10 bg-white/5 text-slate-400'} text-xs cursor-pointer" title="Toggle Bookmark">
                                <i class="ph-fill ph-bookmark-simple"></i>
                            </button>

                            <select data-quick-status="${escapeHtml(pr.slug)}" class="rounded-lg bg-black/60 border border-white/15 px-2.5 py-1.5 text-xs font-semibold text-white cursor-pointer">
                                <option value="not_started" ${st === 'not_started' ? 'selected' : ''}>Not Started</option>
                                <option value="attempted" ${st === 'attempted' ? 'selected' : ''}>Attempted</option>
                                <option value="solved" ${st === 'solved' ? 'selected' : ''}>Solved</option>
                                <option value="needs_revision" ${st === 'needs_revision' ? 'selected' : ''}>Needs Revision</option>
                            </select>

                            <button data-open-problem="${escapeHtml(pr.slug)}" class="px-3.5 py-1.5 rounded-lg bg-indigo-600/80 hover:bg-indigo-500 text-white text-xs font-bold cursor-pointer">
                                Guided Solver
                            </button>

                            <a href="${escapeHtml(pr.externalUrl)}" target="_blank" rel="noopener noreferrer" class="px-3.5 py-1.5 rounded-lg bg-amber-500/15 border border-amber-500/35 text-amber-300 text-xs font-bold hover:bg-amber-500/25">
                                Solve on ${escapeHtml(pr.platform)} →
                            </a>
                        </div>
                    </div>`;
            }).join('');

            return `
                <div class="space-y-4">
                    ${filtersHtml}
                    <div class="text-xs font-mono text-slate-400 px-1">Showing ${(ov.problems || []).length} verified problems in "${escapeHtml(ov.activeTrack.title)}"</div>
                    <div class="space-y-3">
                        ${rows || '<div class="academy-glass p-8 text-center text-sm text-slate-400">No problems match current filters.</div>'}
                    </div>
                </div>`;
        }

        renderAnalyticsTab(ov) {
            const heatmapCols = [];
            for (let w = 0; w < 12; w++) {
                const slice = (ov.heatmap || []).slice(w * 7, w * 7 + 7);
                const cells = slice.map(d => {
                    const cls = d.intensity > 0 ? `l${d.intensity}` : '';
                    return `<div class="heatmap-cell ${cls}" title="${escapeHtml(d.date)}: ${d.count} actions, ${d.solved} solved (${d.minutes}m)"></div>`;
                }).join('');
                heatmapCols.push(`<div class="heatmap-col">${cells}</div>`);
            }

            const revItems = (ov.revisionQueue || []).map(item => `
                <div class="rounded-xl bg-black/35 border border-white/10 p-3.5 flex flex-wrap items-center justify-between gap-3">
                    <div class="space-y-1">
                        <div class="flex items-center gap-2">
                            <span class="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-rose-500/15 text-rose-300 border border-rose-500/25">${item.type === 'topic' ? 'Topic' : escapeHtml(item.difficulty)}</span>
                            <span class="text-sm font-bold text-white">${escapeHtml(item.title)}</span>
                        </div>
                        <p class="text-xs text-slate-400">${escapeHtml(item.reason)}</p>
                    </div>
                    <div class="flex items-center gap-2">
                        ${item.type === 'problem'
                            ? `<button data-open-problem="${escapeHtml(item.slug)}" class="px-3 py-1.5 rounded-lg bg-indigo-600/80 text-white text-xs font-bold cursor-pointer">Review Hints</button>
                               <button data-mark-prob-revised="${escapeHtml(item.slug)}" class="px-3 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-xs font-bold cursor-pointer">Mark Revised</button>`
                            : `<button data-open-topic="${escapeHtml(item.slug)}" class="px-3 py-1.5 rounded-lg bg-indigo-600/80 text-white text-xs font-bold cursor-pointer">Open Lesson</button>`}
                    </div>
                </div>`).join('');

            const weakItems = (ov.weakTopics || []).map(wk => `
                <div class="rounded-xl bg-black/35 border border-white/10 p-3.5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h4 class="text-sm font-bold text-white">${escapeHtml(wk.title)}</h4>
                        <p class="text-xs text-slate-400 mt-0.5">${escapeHtml(wk.reason)}</p>
                    </div>
                    <button data-open-topic="${escapeHtml(wk.topicSlug)}" class="px-3 py-1.5 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold cursor-pointer">
                        Strengthen Topic →
                    </button>
                </div>`).join('');

            const planSteps = (ov.studyPlan?.sessions || []).map(s => `
                <div class="rounded-xl bg-black/35 border border-white/10 p-3.5 flex items-start gap-3">
                    <span class="h-7 w-7 rounded-full bg-indigo-500/20 border border-indigo-500/35 text-indigo-300 font-mono text-xs font-bold flex items-center justify-center shrink-0">${s.step}</span>
                    <div>
                        <div class="text-sm font-bold text-white">${escapeHtml(s.label)} <span class="text-xs font-mono text-cyan-300 ml-1">(${s.minutes} mins)</span></div>
                        <p class="text-xs text-slate-400 mt-0.5">${escapeHtml(s.detail)}</p>
                    </div>
                </div>`).join('');

            return `
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <div class="lg:col-span-7 space-y-6">
                        <div class="academy-glass p-6 space-y-4">
                            <div class="flex flex-wrap items-center justify-between gap-2">
                                <h3 class="text-lg font-display font-bold text-white">84-Day Practice Activity Heatmap</h3>
                                <span class="text-xs font-mono text-emerald-300">Streak: ${ov.summary.currentStreak}d (Best: ${ov.summary.longestStreak}d)</span>
                            </div>
                            <div class="heatmap-grid">${heatmapCols.join('')}</div>
                            <p class="text-xs text-slate-400">Weekly solved: <strong class="text-white">${ov.summary.weeklySolvedCount}</strong> / ${ov.preferences.weeklyGoalProblems} goal • Longest streak tracks consecutive active study days.</p>
                        </div>

                        <div class="academy-glass p-6 space-y-4">
                            <h3 class="text-lg font-display font-bold text-white">Spaced Revision Queue</h3>
                            <div class="space-y-3">${revItems || '<p class="text-sm text-slate-400">No items due for revision right now — solve problems cleanly or flag any tricky problem as Needs Revision.</p>'}</div>
                        </div>

                        <div class="academy-glass p-6 space-y-4">
                            <h3 class="text-lg font-display font-bold text-white">Weak Topics &amp; Attention Areas</h3>
                            <div class="space-y-3">${weakItems || '<p class="text-sm text-slate-400">No weak spots flagged yet — attempted or revision-flagged problems will automatically highlight prerequisite/concept gaps here.</p>'}</div>
                        </div>
                    </div>

                    <div class="lg:col-span-5 space-y-6">
                        <div class="academy-glass p-6 space-y-4">
                            <h3 class="text-lg font-display font-bold text-white">Personalized Daily Study Plan</h3>
                            <div class="space-y-3">${planSteps}</div>
                        </div>

                        <form id="dsa-prefs-form" class="academy-glass p-6 space-y-4">
                            <h3 class="text-lg font-display font-bold text-white">Customize Study Targets</h3>
                            <label class="block text-xs font-semibold text-slate-300">
                                Experience Level
                                <select name="experience_level" class="mt-1 w-full rounded-xl bg-black/50 border border-white/10 px-3 py-2 text-xs text-white">
                                    <option value="beginner" ${ov.preferences.experienceLevel === 'beginner' ? 'selected' : ''}>Beginner (Guided Foundations)</option>
                                    <option value="intermediate" ${ov.preferences.experienceLevel === 'intermediate' ? 'selected' : ''}>Intermediate (Pattern Depth)</option>
                                    <option value="advanced" ${ov.preferences.experienceLevel === 'advanced' ? 'selected' : ''}>Advanced (Hard + Optimization)</option>
                                </select>
                            </label>
                            <div class="grid grid-cols-3 gap-3">
                                <label class="block text-xs font-semibold text-slate-300">
                                    Daily Problems
                                    <input name="daily_problem_target" type="number" min="1" max="20" value="${ov.preferences.dailyProblemTarget}" class="mt-1 w-full rounded-xl bg-black/50 border border-white/10 px-3 py-2 text-xs font-mono text-white" />
                                </label>
                                <label class="block text-xs font-semibold text-slate-300">
                                    Daily Minutes
                                    <input name="daily_minutes_target" type="number" min="15" max="480" value="${ov.preferences.dailyMinutesTarget}" class="mt-1 w-full rounded-xl bg-black/50 border border-white/10 px-3 py-2 text-xs font-mono text-white" />
                                </label>
                                <label class="block text-xs font-semibold text-slate-300">
                                    Weekly Goal
                                    <input name="weekly_goal_problems" type="number" min="1" max="100" value="${ov.preferences.weeklyGoalProblems}" class="mt-1 w-full rounded-xl bg-black/50 border border-white/10 px-3 py-2 text-xs font-mono text-white" />
                                </label>
                            </div>
                            <button type="submit" class="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition cursor-pointer">
                                Save Targets to Profile
                            </button>
                        </form>
                    </div>
                </div>`;
        }

        renderOverview() {
            const ov = this.state.overview;
            const subTabBtn = (key, label, icon) => `
                <button data-switch-tab="${key}" class="academy-track-pill ${this.state.subTab === key ? 'active' : ''}">
                    <i class="${icon}"></i> ${label}
                </button>`;

            let tabBody = '';
            if (this.state.subTab === 'roadmap') tabBody = this.renderRoadmapTab(ov);
            else if (this.state.subTab === 'problems') tabBody = this.renderProblemsTab(ov);
            else tabBody = this.renderAnalyticsTab(ov);

            return `
                <div class="space-y-6">
                    ${this.renderHeroAndStats(ov)}
                    ${this.renderTrackSelector(ov)}
                    ${this.renderSmartRecommendationsStrip(ov)}

                    <div class="flex flex-wrap items-center gap-2.5 pt-2">
                        ${subTabBtn('roadmap', 'Visual Roadmap (Phases 0–4)', 'ph-fill ph-map-trifold')}
                        ${subTabBtn('problems', 'Curated Problem Practice', 'ph-fill ph-code')}
                        ${subTabBtn('analytics', 'Progress, Heatmap & Revision', 'ph-fill ph-chart-line-up')}
                    </div>

                    ${tabBody}
                </div>`;
        }

        renderTopicView() {
            const data = this.state.topicDetail;
            const t = data.topic;
            const l = t.lesson;
            const up = t.userProgress || {};
            const isComp = up.status === 'completed' || up.lesson_completed;
            const pendingPrereqs = (t.prerequisites || []).filter(pr => !pr.completed);

            const prereqChips = (t.prerequisites || []).length
                ? t.prerequisites.map(pr => `
                    <button data-open-topic="${escapeHtml(pr.slug)}" class="px-3 py-1 rounded-full text-xs font-semibold border ${pr.completed ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300' : 'bg-amber-500/15 border-amber-500/35 text-amber-200'} cursor-pointer">
                        ${pr.completed ? '✓' : '○'} ${escapeHtml(pr.title)}
                    </button>`).join('')
                : '<span class="text-xs text-emerald-300">No prerequisites — ideal starting point!</span>';

            const prereqWarn = pendingPrereqs.length > 0
                ? `<div class="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 flex flex-wrap items-center justify-between gap-3">
                    <div class="text-xs sm:text-sm text-amber-200">
                        <strong>Recommended Foundation:</strong> Completing <em>${pendingPrereqs.map(x => escapeHtml(x.title)).join(', ')}</em> first makes this topic much easier.
                    </div>
                    <button data-open-topic="${escapeHtml(pendingPrereqs[0].slug)}" class="px-3.5 py-1.5 rounded-lg bg-amber-400 text-black text-xs font-bold cursor-pointer">Open Prerequisite →</button>
                   </div>`
                : '';

            const probCards = (data.problems || []).map(pr => {
                const pSt = pr.userProgress?.status || 'not_started';
                return `
                    <div class="rounded-xl bg-black/40 border border-white/10 p-4 flex flex-wrap items-center justify-between gap-3 hover:border-indigo-400/35 transition">
                        <div class="space-y-1">
                            <div class="flex flex-wrap items-center gap-2">
                                ${this.renderDiffBadge(pr.difficulty)}
                                ${this.renderStatusPill(pSt)}
                                <span class="text-[11px] font-mono text-slate-400">${escapeHtml(pr.patternTag)}</span>
                            </div>
                            <h4 class="text-sm sm:text-base font-bold text-white">${escapeHtml(pr.title)}</h4>
                            <p class="text-xs text-slate-400">${escapeHtml(pr.learningObjective)}</p>
                        </div>
                        <div class="flex flex-wrap items-center gap-2">
                            <button data-open-problem="${escapeHtml(pr.slug)}" class="px-3.5 py-1.5 rounded-lg bg-indigo-600/80 hover:bg-indigo-500 text-white text-xs font-bold cursor-pointer">
                                Guided Practice →
                            </button>
                            <a href="${escapeHtml(pr.externalUrl)}" target="_blank" rel="noopener noreferrer" class="px-3.5 py-1.5 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold hover:bg-amber-500/25">
                                Solve on ${escapeHtml(pr.platform)} →
                            </a>
                        </div>
                    </div>`;
            }).join('');

            return `
                <div class="space-y-6">
                    <div class="flex flex-wrap items-center justify-between gap-3">
                        <button data-back-overview="1" class="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-slate-200 text-xs font-bold hover:bg-white/10 cursor-pointer flex items-center gap-1.5">
                            <i class="ph-bold ph-arrow-left"></i> Back to DSA Academy Roadmap
                        </button>
                        <div class="text-xs font-mono text-slate-400">${escapeHtml(t.phaseTitle)} • Lesson #${t.sortOrder}</div>
                    </div>

                    ${prereqWarn}

                    <div class="academy-glass p-6 sm:p-8 space-y-5">
                        <div class="flex flex-wrap items-start justify-between gap-4">
                            <div class="space-y-2 max-w-3xl">
                                <div class="flex flex-wrap items-center gap-2">
                                    <span class="px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-xs font-bold uppercase">${escapeHtml(t.level)}</span>
                                    <span class="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 text-xs font-mono">~${t.estimatedHours} hrs • ${t.solvedCount}/${t.problemCount} solved</span>
                                    ${this.renderStatusPill(up.status || 'not_started')}
                                </div>
                                <h2 class="text-2xl sm:text-3xl font-display font-extrabold text-white">${escapeHtml(t.title)}</h2>
                                <p class="text-sm text-slate-300">${escapeHtml(t.summary)}</p>
                            </div>

                            <div class="flex flex-wrap items-center gap-2">
                                ${t.dsaLabPath ? `<a href="${escapeHtml(t.dsaLabPath)}" class="px-4 py-2.5 rounded-xl bg-cyan-500/15 border border-cyan-500/40 text-cyan-200 text-xs font-bold hover:bg-cyan-500/25 flex items-center gap-1.5"><i class="ph-fill ph-play-circle"></i> Visualize in DSA Lab ↗</a>` : ''}
                                <button data-complete-topic="${escapeHtml(t.slug)}" class="px-4 py-2.5 rounded-xl ${isComp ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-200' : 'bg-indigo-600 hover:bg-indigo-500 text-white'} text-xs font-bold cursor-pointer">
                                    ${isComp ? '✓ Lesson Completed (Click to Revise)' : 'Mark Lesson Complete'}
                                </button>
                                <button data-revise-topic="${escapeHtml(t.slug)}" class="px-3.5 py-2.5 rounded-xl bg-rose-500/15 border border-rose-500/35 text-rose-300 text-xs font-bold hover:bg-rose-500/25 cursor-pointer">
                                    Flag Needs Revision
                                </button>
                            </div>
                        </div>

                        <div class="pt-3 border-t border-white/10 flex flex-wrap items-center gap-2">
                            <span class="text-xs font-bold text-slate-400 mr-1">Prerequisites:</span>
                            ${prereqChips}
                        </div>
                    </div>

                    ${t.visualType ? `<div id="topic-inline-sim"></div>` : ''}

                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div class="academy-glass p-6 space-y-4">
                            <h3 class="text-lg font-display font-bold text-white">1. Concept &amp; Why It Matters</h3>
                            <p class="text-sm text-slate-300 leading-relaxed">${escapeHtml(l.conceptExplanation)}</p>
                            <div class="p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/25">
                                <div class="text-xs font-bold text-indigo-300 uppercase mb-1">Why Useful in Interviews</div>
                                <p class="text-xs sm:text-sm text-slate-200">${escapeHtml(l.whyUseful)}</p>
                            </div>
                            <div class="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/25">
                                <div class="text-xs font-bold text-emerald-300 uppercase mb-1">Core Mental Intuition</div>
                                <p class="text-xs sm:text-sm text-slate-200">${escapeHtml(l.intuition)}</p>
                            </div>
                        </div>

                        <div class="academy-glass p-6 space-y-4">
                            <h3 class="text-lg font-display font-bold text-white">2. Step-by-Step Working &amp; Pseudocode</h3>
                            <ol class="list-decimal list-inside space-y-1.5 text-xs sm:text-sm text-slate-300">
                                ${(l.stepByStep || []).map(s => `<li>${escapeHtml(s)}</li>`).join('')}
                            </ol>
                            <pre class="rounded-xl bg-black/65 border border-white/10 p-4 text-xs font-mono text-cyan-200 overflow-x-auto leading-relaxed">${escapeHtml(l.pseudocode)}</pre>
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                                <div class="p-3 rounded-xl bg-white/5 border border-white/10"><span class="text-cyan-300 font-bold">Time:</span> ${escapeHtml(l.timeComplexity)}</div>
                                <div class="p-3 rounded-xl bg-white/5 border border-white/10"><span class="text-purple-300 font-bold">Space:</span> ${escapeHtml(l.spaceComplexity)}</div>
                            </div>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <div class="academy-glass p-5 space-y-2.5">
                            <h4 class="text-sm font-bold text-amber-300 uppercase tracking-wider">When to Use This Pattern</h4>
                            <ul class="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-slate-300">
                                ${(l.whenToUse || []).map(w => `<li>${escapeHtml(w)}</li>`).join('')}
                            </ul>
                        </div>
                        <div class="academy-glass p-5 space-y-2.5">
                            <h4 class="text-sm font-bold text-rose-300 uppercase tracking-wider">Common Mistakes</h4>
                            <ul class="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-slate-300">
                                ${(l.commonMistakes || []).map(m => `<li>${escapeHtml(m)}</li>`).join('')}
                            </ul>
                        </div>
                        <div class="academy-glass p-5 space-y-2.5">
                            <h4 class="text-sm font-bold text-cyan-300 uppercase tracking-wider">Edge Cases &amp; Comparison</h4>
                            <ul class="list-disc list-inside space-y-1.5 text-xs sm:text-sm text-slate-300">
                                ${(l.edgeCases || []).map(e => `<li>${escapeHtml(e)}</li>`).join('')}
                            </ul>
                            <p class="text-xs text-slate-400 pt-2 border-t border-white/10"><strong>Comparison:</strong> ${escapeHtml(l.approachComparison)}</p>
                        </div>
                    </div>

                    <div class="academy-glass p-6 space-y-4">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <h3 class="text-lg font-display font-bold text-white">Practice Problems (Ordered Easy → Medium → Hard)</h3>
                            <span class="text-xs text-slate-400">${escapeHtml(t.completionCriteria)}</span>
                        </div>
                        <div class="space-y-3">${probCards}</div>
                    </div>

                    <div class="academy-glass p-6 space-y-3">
                        <div class="text-sm font-bold text-white">Revision Checkpoint &amp; Personal Topic Notes</div>
                        <p class="text-xs text-amber-300">Checkpoint: ${escapeHtml(t.revisionCheckpoint)}</p>
                        <textarea id="topic-notes-input" rows="3" placeholder="Write key invariants, formulas, or pitfalls to remember for revision..." class="w-full rounded-xl bg-black/50 border border-white/10 p-3 text-xs text-white focus:border-indigo-400 outline-none">${escapeHtml(up.personal_notes || '')}</textarea>
                        <button data-save-topic-notes="${escapeHtml(t.slug)}" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold cursor-pointer">
                            Save Topic Notes
                        </button>
                    </div>
                </div>`;
        }

        renderProblemView() {
            const pr = this.state.problemDetail;
            const up = pr.userProgress || {};
            const st = up.status || 'not_started';
            const hints = pr.hints || [];
            const revealed = this.state.revealedHintsCount || 0;
            const bm = Boolean(up.is_bookmarked);
            const activeStep = up.guided_step || 1;

            const hintCards = hints.map((hText, idx) => {
                const isOpen = idx < revealed;
                const hintTitles = ['Conceptual Direction', 'Pattern / Data Structure', 'Approach Outline', 'Pseudocode Reasoning'];
                if (isOpen) {
                    return `
                        <div class="rounded-xl bg-indigo-500/10 border border-indigo-500/30 p-3.5 space-y-1">
                            <div class="text-xs font-bold text-indigo-300">Hint ${idx + 1}: ${hintTitles[idx] || 'Hint'}</div>
                            <p class="text-xs sm:text-sm text-slate-200">${escapeHtml(hText)}</p>
                        </div>`;
                }
                const canUnlock = idx === revealed;
                return `
                    <div class="rounded-xl bg-black/40 border border-white/10 p-3 flex items-center justify-between gap-3">
                        <span class="text-xs text-slate-400">Hint ${idx + 1}: ${hintTitles[idx] || 'Hint'} (locked — try thinking first)</span>
                        ${canUnlock
                            ? `<button data-reveal-hint="${idx + 1}" class="px-3 py-1 rounded-lg bg-amber-500/15 border border-amber-500/35 text-amber-300 text-xs font-bold hover:bg-amber-500/25 cursor-pointer">Reveal Hint ${idx + 1}</button>`
                            : `<span class="text-[11px] font-mono text-slate-600">Unlock #${idx} first</span>`}
                    </div>`;
            }).join('');

            const workflowItems = (pr.guidedWorkflow || []).map(w => {
                const done = w.step < activeStep || st === 'solved';
                const curr = w.step === activeStep && st !== 'solved';
                return `
                    <button data-set-guided-step="${w.step}" class="w-full text-left rounded-xl p-3 border ${curr ? 'bg-cyan-500/10 border-cyan-500/40' : done ? 'bg-emerald-500/10 border-emerald-500/25' : 'bg-black/30 border-white/10'} hover:border-indigo-400/40 transition cursor-pointer">
                        <div class="flex items-center gap-2 text-xs font-bold ${curr ? 'text-cyan-300' : done ? 'text-emerald-300' : 'text-slate-300'}">
                            <span>${done ? '✓' : w.step + '.'}</span>
                            <span>${escapeHtml(w.title)}</span>
                        </div>
                        <p class="text-[11px] text-slate-400 mt-0.5">${escapeHtml(w.prompt)}</p>
                    </button>`;
            }).join('');

            const relatedHtml = (pr.relatedProblems || []).map(rp => `
                <button data-open-problem="${escapeHtml(rp.slug)}" class="text-left rounded-xl bg-black/35 border border-white/10 p-3 hover:border-indigo-400/35 transition cursor-pointer">
                    <div class="flex items-center justify-between gap-2">
                        <span class="text-xs font-bold text-white">${escapeHtml(rp.title)}</span>
                        ${this.renderDiffBadge(rp.difficulty)}
                    </div>
                    <div class="text-[11px] text-slate-400 mt-1">${escapeHtml(rp.patternTag)}</div>
                </button>`).join('');

            return `
                <div class="space-y-6">
                    <div class="flex flex-wrap items-center justify-between gap-3">
                        <div class="flex items-center gap-2">
                            <button data-back-overview="1" class="px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-slate-200 text-xs font-bold hover:bg-white/10 cursor-pointer">
                                ← Roadmap
                            </button>
                            <button data-open-topic="${escapeHtml(pr.primaryTopicSlug)}" class="px-3.5 py-2 rounded-xl bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 text-xs font-bold hover:bg-indigo-500/25 cursor-pointer">
                                Concept Lesson: ${escapeHtml(pr.primaryTopicTitle)}
                            </button>
                        </div>
                        ${pr.dsaLabPath ? `<a href="${escapeHtml(pr.dsaLabPath)}" class="px-3.5 py-2 rounded-xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 text-xs font-bold hover:bg-cyan-500/25">Visualize in DSA Lab ↗</a>` : ''}
                    </div>

                    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
                        <div class="lg:col-span-7 space-y-6">
                            <div class="academy-glass p-6 sm:p-7 space-y-4">
                                <div class="flex flex-wrap items-center justify-between gap-2">
                                    <div class="flex flex-wrap items-center gap-2">
                                        ${this.renderDiffBadge(pr.difficulty)}
                                        <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-500/15 border border-indigo-500/30 text-indigo-300">${escapeHtml(pr.patternTag)}</span>
                                        <span class="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-white/5 border border-white/10 text-slate-300">${escapeHtml(pr.platform)}</span>
                                    </div>
                                    <button data-toggle-bookmark="${escapeHtml(pr.slug)}" data-bm="${bm ? '1' : '0'}" class="px-3 py-1.5 rounded-lg border ${bm ? 'border-amber-400/50 bg-amber-500/15 text-amber-300' : 'border-white/10 bg-white/5 text-slate-300'} text-xs font-bold cursor-pointer">
                                        <i class="ph-fill ph-bookmark-simple"></i> ${bm ? 'Bookmarked' : 'Bookmark'}
                                    </button>
                                </div>

                                <h2 class="text-2xl sm:text-3xl font-display font-extrabold text-white">${escapeHtml(pr.title)}</h2>
                                <p class="text-sm text-slate-200 leading-relaxed">${escapeHtml(pr.statementSummary)}</p>

                                <div class="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs text-emerald-200">
                                    <strong>Learning Objective:</strong> ${escapeHtml(pr.learningObjective)}
                                </div>

                                <div class="space-y-2">
                                    <div class="text-xs font-bold uppercase tracking-wider text-slate-400">Sample Input / Output</div>
                                    ${(pr.examples || []).map(ex => `
                                        <div class="rounded-xl bg-black/50 border border-white/10 p-3 font-mono text-xs text-slate-300 space-y-1">
                                            <div><span class="text-cyan-300">Input:</span> ${escapeHtml(ex.input)}</div>
                                            <div><span class="text-emerald-300">Output:</span> ${escapeHtml(ex.output)}</div>
                                            ${ex.note ? `<div class="text-slate-400 font-sans text-[11px]">Note: ${escapeHtml(ex.note)}</div>` : ''}
                                        </div>`).join('')}
                                </div>

                                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                                    <div class="p-3.5 rounded-xl bg-black/35 border border-white/10 space-y-1.5">
                                        <div class="font-bold text-slate-300 uppercase">Constraints</div>
                                        <ul class="list-disc list-inside text-slate-400 space-y-1">${(pr.constraints || []).map(c => `<li>${escapeHtml(c)}</li>`).join('')}</ul>
                                    </div>
                                    <div class="p-3.5 rounded-xl bg-black/35 border border-white/10 space-y-1.5">
                                        <div class="font-bold text-rose-300 uppercase">Key Edge Cases</div>
                                        <ul class="list-disc list-inside text-slate-400 space-y-1">${(pr.edgeCases || []).map(e => `<li>${escapeHtml(e)}</li>`).join('')}</ul>
                                    </div>
                                </div>

                                <div class="pt-2 flex flex-wrap items-center gap-3">
                                    <a href="${escapeHtml(pr.externalUrl)}" target="_blank" rel="noopener noreferrer" class="px-5 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 text-black text-sm font-extrabold shadow-lg hover:brightness-110 transition inline-flex items-center gap-2">
                                        Solve on ${escapeHtml(pr.platform)} →
                                    </a>
                                    <span class="text-[11px] text-slate-500">Opens verified ${escapeHtml(pr.platform)} page in a new tab. Record your result cleanly afterward.</span>
                                </div>
                            </div>

                            <div class="academy-glass p-6 space-y-3">
                                <h3 class="text-base font-display font-bold text-white">Progressive Hints &amp; Intuition</h3>
                                <div class="space-y-2.5">${hintCards}</div>

                                <div class="flex flex-wrap gap-2 pt-2">
                                    <button data-toggle-brute="1" class="px-3.5 py-2 rounded-xl bg-white/5 border border-white/15 text-xs font-bold text-slate-200 cursor-pointer">
                                        ${this.state.showBruteForce ? 'Hide Brute-Force Baseline' : 'Show Brute-Force Baseline'}
                                    </button>
                                    <button data-toggle-optimal="1" class="px-3.5 py-2 rounded-xl bg-cyan-500/15 border border-cyan-500/35 text-xs font-bold text-cyan-200 cursor-pointer">
                                        ${this.state.showOptimalHint ? 'Hide Optimal Direction & Targets' : 'Show Optimal Direction & Targets'}
                                    </button>
                                </div>

                                ${this.state.showBruteForce ? `<div class="p-3.5 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-300"><strong>Brute Force:</strong> ${escapeHtml(pr.bruteForceIntuition)}</div>` : ''}
                                ${this.state.showOptimalHint ? `
                                    <div class="p-3.5 rounded-xl bg-cyan-500/10 border border-cyan-500/25 text-xs text-slate-200 space-y-1">
                                        <div><strong>Optimization Direction:</strong> ${escapeHtml(pr.optimizationDirection)}</div>
                                        <div class="font-mono text-cyan-300 pt-1">Target Time: ${escapeHtml(pr.expectedTime)} | Target Space: ${escapeHtml(pr.expectedSpace)}</div>
                                    </div>` : ''}
                            </div>
                        </div>

                        <div class="lg:col-span-5 space-y-6">
                            <div class="academy-glass p-6 space-y-4">
                                <div class="flex items-center justify-between">
                                    <h3 class="text-base font-display font-bold text-white">Log Solution &amp; Spaced Revision</h3>
                                    ${this.renderStatusPill(st)}
                                </div>

                                <div class="grid grid-cols-2 gap-2">
                                    <button data-prob-status="solved" class="px-3 py-2 rounded-xl ${st === 'solved' ? 'bg-emerald-500 text-black font-extrabold' : 'bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 font-bold'} text-xs cursor-pointer">✓ Mark Solved</button>
                                    <button data-prob-status="attempted" class="px-3 py-2 rounded-xl ${st === 'attempted' ? 'bg-amber-400 text-black font-extrabold' : 'bg-amber-500/15 border border-amber-500/35 text-amber-300 font-bold'} text-xs cursor-pointer">Tried / Stuck</button>
                                    <button data-prob-status="needs_revision" class="px-3 py-2 rounded-xl ${st === 'needs_revision' ? 'bg-rose-500 text-white font-extrabold' : 'bg-rose-500/15 border border-rose-500/35 text-rose-300 font-bold'} text-xs cursor-pointer">Flag Needs Revision</button>
                                    <button data-prob-status="not_started" class="px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-slate-300 text-xs font-semibold cursor-pointer">Reset Status</button>
                                </div>

                                <div class="grid grid-cols-2 gap-3 text-xs">
                                    <label class="text-slate-400">
                                        Confidence (1–5)
                                        <select id="prob-confidence" class="mt-1 w-full rounded-lg bg-black/60 border border-white/15 px-2.5 py-1.5 text-white">
                                            ${[1, 2, 3, 4, 5].map(v => `<option value="${v}" ${(up.confidence_level || 3) === v ? 'selected' : ''}>${v} ${v === 1 ? '(Very Shaky)' : v === 5 ? '(Mastered)' : ''}</option>`).join('')}
                                        </select>
                                    </label>
                                    <div class="flex flex-col justify-end">
                                        <button data-mark-prob-revised="${escapeHtml(pr.slug)}" class="w-full py-2 rounded-lg bg-indigo-500/15 border border-indigo-500/35 text-indigo-300 font-bold cursor-pointer">
                                            Log Revision (+Next Cycle)
                                        </button>
                                    </div>
                                </div>

                                <div class="space-y-2">
                                    <label class="block text-xs font-bold text-slate-300">Personal Notes &amp; Mistakes Log</label>
                                    <textarea id="prob-notes-input" rows="3" placeholder="What pattern unlocked it? Which edge case tripped you up?" class="w-full rounded-xl bg-black/50 border border-white/10 p-3 text-xs text-white focus:border-indigo-400 outline-none">${escapeHtml(up.personal_notes || '')}</textarea>
                                    <button data-save-prob-notes="${escapeHtml(pr.slug)}" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold cursor-pointer">Save Problem Notes</button>
                                </div>
                            </div>

                            <div class="academy-glass p-6 space-y-3">
                                <h3 class="text-base font-display font-bold text-white">9-Step Guided Solving Method</h3>
                                <div class="space-y-2">${workflowItems}</div>
                            </div>

                            ${relatedHtml ? `
                                <div class="academy-glass p-6 space-y-3">
                                    <h3 class="text-sm font-bold uppercase tracking-wider text-slate-400">Related Pattern Problems</h3>
                                    <div class="grid grid-cols-1 gap-2">${relatedHtml}</div>
                                </div>` : ''}
                        </div>
                    </div>
                </div>`;
        }

        render() {
            if (!this.root) return;
            if (this.activeSimPlayer) {
                this.activeSimPlayer.destroy();
                this.activeSimPlayer = null;
            }

            if (this.state.loading) {
                this.root.innerHTML = this.renderLoading();
                return;
            }
            if (this.state.error) {
                this.root.innerHTML = this.renderError();
                return;
            }

            if (this.state.view === 'topic' && this.state.topicDetail) {
                this.root.innerHTML = this.renderTopicView();
                const simEl = document.getElementById('topic-inline-sim');
                const vType = this.state.topicDetail.topic.visualType;
                if (simEl && vType && window.DSALabEngine) {
                    this.activeSimPlayer = window.DSALabEngine.createPresetSimulation(simEl, vType);
                }
                return;
            }

            if (this.state.view === 'problem' && this.state.problemDetail) {
                this.root.innerHTML = this.renderProblemView();
                return;
            }

            if (this.state.overview) {
                this.root.innerHTML = this.renderOverview();
            }
        }

        bindRootDelegation() {
            this.root.addEventListener('click', (e) => {
                const target = e.target.closest('button, [data-open-topic], [data-open-problem]');
                if (!target) return;

                if (target.dataset.action === 'reload-overview') return this.loadOverview();
                if (target.dataset.backOverview) {
                    this.state.view = 'overview';
                    this.syncHashRoute('overview');
                    this.render();
                    return;
                }
                if (target.dataset.selectTrack) {
                    this.state.subTab = 'roadmap';
                    return this.loadOverview({ trackSlug: target.dataset.selectTrack });
                }
                if (target.dataset.switchTab) {
                    this.state.subTab = target.dataset.switchTab;
                    return this.render();
                }
                if (target.dataset.togglePhase !== undefined) {
                    const ph = parseInt(target.dataset.togglePhase, 10);
                    if (this.state.expandedPhases.has(ph)) this.state.expandedPhases.delete(ph);
                    else this.state.expandedPhases.add(ph);
                    return this.render();
                }
                if (target.dataset.openTopic) return this.openTopic(target.dataset.openTopic);
                if (target.dataset.openProblem) return this.openProblem(target.dataset.openProblem);

                if (target.dataset.completeTopic) {
                    return this.saveTopicProgress(target.dataset.completeTopic, { status: 'completed', lesson_completed: true }, 'Lesson completed!');
                }
                if (target.dataset.reviseTopic) {
                    return this.saveTopicProgress(target.dataset.reviseTopic, { status: 'needs_revision' }, 'Flagged topic for revision.');
                }
                if (target.dataset.saveTopicNotes) {
                    const notesEl = document.getElementById('topic-notes-input');
                    return this.saveTopicProgress(target.dataset.saveTopicNotes, { personal_notes: notesEl ? notesEl.value : '' }, 'Topic notes saved!');
                }

                if (target.dataset.toggleBookmark) {
                    const slug = target.dataset.toggleBookmark;
                    const curr = target.dataset.bm === '1';
                    return this.saveProblemProgress(slug, { is_bookmarked: !curr }, !curr ? 'Added to bookmarks!' : 'Bookmark removed.');
                }
                if (target.dataset.probStatus && this.state.problemDetail) {
                    const confEl = document.getElementById('prob-confidence');
                    const confidence_level = confEl ? parseInt(confEl.value, 10) : 3;
                    return this.saveProblemProgress(
                        this.state.problemDetail.slug,
                        { status: target.dataset.probStatus, confidence_level },
                        `Marked problem as "${target.dataset.probStatus.replace('_', ' ')}".`
                    );
                }
                if (target.dataset.markProbRevised) {
                    return this.saveProblemProgress(
                        target.dataset.markProbRevised,
                        { mark_revised: true, status: 'solved' },
                        'Logged revision checkpoint & updated review schedule!'
                    );
                }
                if (target.dataset.saveProbNotes) {
                    const notesEl = document.getElementById('prob-notes-input');
                    return this.saveProblemProgress(
                        target.dataset.saveProbNotes,
                        { personal_notes: notesEl ? notesEl.value : '' },
                        'Problem notes saved to database!'
                    );
                }
                if (target.dataset.revealHint && this.state.problemDetail) {
                    const nextCount = parseInt(target.dataset.revealHint, 10);
                    this.state.revealedHintsCount = Math.max(this.state.revealedHintsCount, nextCount);
                    if (this.getToken()) {
                        this.apiFetch(`/api/dsa/problems/${encodeURIComponent(this.state.problemDetail.slug)}/progress`, {
                            method: 'PUT',
                            body: { hints_used: this.state.revealedHintsCount },
                            requireAuth: true
                        }).catch(() => { /* non-fatal */ });
                    }
                    return this.render();
                }
                if (target.dataset.setGuidedStep && this.state.problemDetail) {
                    const step = parseInt(target.dataset.setGuidedStep, 10);
                    if (!this.state.problemDetail.userProgress) this.state.problemDetail.userProgress = {};
                    this.state.problemDetail.userProgress.guided_step = step;
                    if (this.getToken()) {
                        this.apiFetch(`/api/dsa/problems/${encodeURIComponent(this.state.problemDetail.slug)}/progress`, {
                            method: 'PUT',
                            body: { guided_step: step },
                            requireAuth: true
                        }).catch(() => { /* non-fatal */ });
                    }
                    return this.render();
                }
                if (target.dataset.toggleBrute) {
                    this.state.showBruteForce = !this.state.showBruteForce;
                    return this.render();
                }
                if (target.dataset.toggleOptimal) {
                    this.state.showOptimalHint = !this.state.showOptimalHint;
                    return this.render();
                }
            });

            this.root.addEventListener('change', (e) => {
                const el = e.target;
                if (el.id === 'dsa-phase-filter') {
                    this.state.phaseFilter = el.value;
                    return this.loadOverview();
                }
                if (el.id === 'dsa-diff-filter') {
                    this.state.difficultyFilter = el.value;
                    return this.loadOverview();
                }
                if (el.id === 'dsa-status-filter') {
                    this.state.statusFilter = el.value;
                    return this.loadOverview();
                }
                if (el.id === 'dsa-bm-filter') {
                    this.state.bookmarkedOnly = Boolean(el.checked);
                    return this.loadOverview();
                }
                if (el.dataset.quickStatus) {
                    return this.saveProblemProgress(el.dataset.quickStatus, { status: el.value }, 'Problem status updated!');
                }
            });

            this.root.addEventListener('input', (e) => {
                if (e.target.id === 'dsa-search-input') {
                    const val = e.target.value;
                    this.state.searchQuery = val;
                    clearTimeout(this.searchDebounce);
                    this.searchDebounce = setTimeout(() => {
                        this.loadOverview();
                    }, 260);
                }
            });

            this.root.addEventListener('submit', (e) => {
                if (e.target.id === 'dsa-prefs-form') {
                    e.preventDefault();
                    const fd = new FormData(e.target);
                    this.savePreferences({
                        active_track_slug: this.state.activeTrackSlug,
                        experience_level: fd.get('experience_level'),
                        daily_problem_target: parseInt(fd.get('daily_problem_target'), 10),
                        daily_minutes_target: parseInt(fd.get('daily_minutes_target'), 10),
                        weekly_goal_problems: parseInt(fd.get('weekly_goal_problems'), 10)
                    });
                }
            });
        }
    }

    function bootDsaAcademy() {
        const root = document.getElementById('dsa-academy-root');
        if (!root || window.dsaAcademyApp) return;
        window.dsaAcademyApp = new DSAAcademyApp(root);
        window.dsaAcademyApp.init();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', bootDsaAcademy);
    } else {
        bootDsaAcademy();
    }
})();
