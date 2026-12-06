/**
 * BU Resource Hub - Instant Local PYQ PDF Previewer (PDF.js Streaming) & Course Promo
 * Renders local /papers PDFs with progressive lazy page rendering, zoom/fit controls,
 * fullscreen mode, keyboard & touch gestures, fallback recovery, and XSS-safe DOM updates.
 */

(function () {
    function isSafeHref(url) {
        if (!url) return false;
        if (String(url).startsWith('/')) return true;
        try {
            const parsed = new URL(url, window.location.origin);
            return parsed.protocol === 'https:' || parsed.protocol === 'http:';
        } catch (_) {
            return false;
        }
    }

    function isValidDriveId(id) {
        return typeof id === 'string' && /^[a-zA-Z0-9_-]{10,100}$/.test(id);
    }

    // ===========================================
    // 1. CENTRALIZED MANIFEST & PDF.JS LOADER
    // ===========================================
    let fetchedManifestPromise = null;
    async function ensureManifestData() {
        if (window.PyqManifest && Array.isArray(window.PyqManifest.papers)) {
            return window.PyqManifest;
        }
        if (!fetchedManifestPromise) {
            fetchedManifestPromise = fetch('/data/pyq-manifest.json')
                .then(r => (r.ok ? r.json() : null))
                .then(data => {
                    if (!data || !Array.isArray(data.papers)) return null;
                    const byId = new Map();
                    const byDriveId = new Map();
                    const byLocal = new Map();
                    data.papers.forEach(p => {
                        byId.set(p.id, p);
                        if (p.driveId) byDriveId.set(p.driveId, p);
                        if (p.localPath) byLocal.set(p.localPath, p);
                    });
                    const api = {
                        version: data.generatedAt,
                        papers: data.papers,
                        getById: id => byId.get(id) || null,
                        getByDriveId: dId => byDriveId.get(dId) || null,
                        resolve: ref => {
                            if (!ref) return null;
                            if (byId.has(ref)) return byId.get(ref);
                            if (byDriveId.has(ref)) return byDriveId.get(ref);
                            try {
                                const pathOnly = new URL(ref, window.location.origin).pathname;
                                if (byLocal.has(pathOnly)) return byLocal.get(pathOnly);
                            } catch (_) {
                                /* ignore */
                            }
                            const m = String(ref).match(/\/d\/([a-zA-Z0-9_-]+)|[?&]id=([a-zA-Z0-9_-]+)/);
                            if (m && byDriveId.has(m[1] || m[2])) return byDriveId.get(m[1] || m[2]);
                            return null;
                        }
                    };
                    window.PyqManifest = api;
                    return api;
                })
                .catch(() => null);
        }
        return fetchedManifestPromise;
    }

    let pdfjsPromise = null;
    async function loadPdfJs() {
        if (!pdfjsPromise) {
            pdfjsPromise = import('/vendor/pdfjs/pdf.min.mjs').then(lib => {
                if (lib && lib.GlobalWorkerOptions) {
                    lib.GlobalWorkerOptions.workerSrc = '/vendor/pdfjs/pdf.worker.min.mjs';
                }
                return lib;
            });
        }
        return pdfjsPromise;
    }

    // Lightweight LRU cache of opened PDF documents (max 5)
    const docCache = new Map();
    function cachePutDoc(key, entry) {
        if (docCache.has(key)) {
            docCache.delete(key);
        } else if (docCache.size >= 5) {
            const oldestKey = docCache.keys().next().value;
            const oldest = docCache.get(oldestKey);
            docCache.delete(oldestKey);
            try {
                if (oldest?.doc?.destroy) oldest.doc.destroy();
                else if (oldest?.loadingTask?.destroy) oldest.loadingTask.destroy();
            } catch (_) { /* ignore */ }
        }
        docCache.set(key, entry);
    }

    // ===========================================
    // 2. INSTANT BUILT-IN PDF PREVIEW MODAL
    // ===========================================
    document.addEventListener('DOMContentLoaded', () => {
        let modal = document.getElementById('drive-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'drive-modal';
            modal.setAttribute('role', 'dialog');
            modal.setAttribute('aria-modal', 'true');
            modal.setAttribute('aria-label', 'Document Preview');
            document.body.insertBefore(modal, document.body.firstChild);
        }

        modal.innerHTML = `
            <div id="drive-modal-inner">
                <div id="drive-modal-header">
                    <i class="ph-fill ph-file-pdf" style="color:#6366f1;font-size:18px;flex-shrink:0"></i>
                    <span id="drive-modal-title">Document</span>
                    <span id="pyq-meta-pill" class="pyq-meta-pill hidden"></span>
                    <span class="drive-modal-tag">Local PDF</span>
                    <a id="drive-modal-open-link" href="#" target="_blank" rel="noopener" title="Open in New Tab">
                        <i class="ph-bold ph-arrow-square-out"></i> <span>New Tab</span>
                    </a>
                    <a id="drive-modal-download" href="#" target="_blank" rel="noopener" title="Download PDF" download>
                        <i class="ph-bold ph-download-simple"></i> <span>Download</span>
                    </a>
                    <button id="pyq-fullscreen-btn" class="pyq-tool-btn" type="button" title="Toggle Fullscreen (F)" aria-label="Toggle Fullscreen">
                        <i class="ph-bold ph-arrows-out"></i>
                    </button>
                    <button id="drive-modal-close" type="button" title="Close preview (Esc)" aria-label="Close preview">
                        <i class="ph-bold ph-x"></i>
                    </button>
                </div>

                <div class="pyq-toolbar" id="pyq-toolbar">
                    <div class="pyq-tool-group">
                        <button type="button" id="pyq-prev-page" class="pyq-tool-btn" title="Previous Page (←)" aria-label="Previous Page">
                            <i class="ph-bold ph-caret-left"></i>
                        </button>
                        <label class="pyq-page-jump">
                            <input type="number" id="pyq-page-input" class="pyq-page-input" min="1" value="1" aria-label="Page number">
                            <span>/ <span id="pyq-page-total">-</span></span>
                        </label>
                        <button type="button" id="pyq-next-page" class="pyq-tool-btn" title="Next Page (→)" aria-label="Next Page">
                            <i class="ph-bold ph-caret-right"></i>
                        </button>
                    </div>

                    <div class="pyq-tool-group">
                        <button type="button" id="pyq-zoom-out" class="pyq-tool-btn" title="Zoom Out (-)" aria-label="Zoom Out">
                            <i class="ph-bold ph-minus"></i>
                        </button>
                        <span id="pyq-zoom-label" class="pyq-zoom-label">100%</span>
                        <button type="button" id="pyq-zoom-in" class="pyq-tool-btn" title="Zoom In (+)" aria-label="Zoom In">
                            <i class="ph-bold ph-plus"></i>
                        </button>
                        <button type="button" id="pyq-fit-width" class="pyq-tool-btn active" title="Fit to Width (0)">Fit Width</button>
                        <button type="button" id="pyq-fit-page" class="pyq-tool-btn" title="Fit to Page">Fit Page</button>
                    </div>
                </div>

                <div class="pyq-viewer-body" id="pyq-viewer-body">
                    <div id="pyq-loading-skeleton" class="pyq-skeleton-overlay">
                        <div class="pyq-skeleton-sheet">
                            <div class="flex items-center gap-3 mb-5">
                                <div class="spinner-ring" style="width:26px;height:26px;border-width:2.5px"></div>
                                <span id="pyq-loading-msg" class="text-xs font-semibold text-indigo-300">Initializing instant PDF stream&hellip;</span>
                            </div>
                            <div class="pyq-skeleton-line" style="width:65%;height:16px"></div>
                            <div class="pyq-skeleton-line" style="width:42%"></div>
                            <div class="pyq-skeleton-line" style="width:100%;margin-top:22px"></div>
                            <div class="pyq-skeleton-line" style="width:94%"></div>
                            <div class="pyq-skeleton-line" style="width:88%"></div>
                            <div class="pyq-skeleton-line" style="width:72%;margin-bottom:0"></div>
                        </div>
                    </div>

                    <div id="pyq-pages-stack" class="pyq-pages-stack"></div>

                    <div id="pyq-fallback-box" class="pyq-fallback-card hidden">
                        <i class="ph-fill ph-warning-circle text-3xl text-amber-400"></i>
                        <h3 class="text-base font-bold text-white mt-2">Unable to initialize PDF canvas</h3>
                        <p id="pyq-fallback-msg" class="text-xs text-slate-400 mt-1.5 leading-relaxed"></p>
                        <div class="pyq-fallback-actions">
                            <button type="button" id="pyq-retry-btn" class="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold">Retry</button>
                            <button type="button" id="pyq-native-iframe-btn" class="px-4 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-slate-200 border border-white/10 text-xs font-bold">Use Browser Viewer</button>
                            <a id="pyq-drive-fallback-link" href="#" target="_blank" rel="noopener" class="hidden px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-cyan-300 border border-cyan-500/30 text-xs font-bold">Open Source Link</a>
                        </div>
                    </div>

                    <iframe id="drive-iframe" class="hidden" src="about:blank" title="Document Fallback Viewer" allow="autoplay" allowfullscreen style="width:100%;height:100%;min-height:70vh;border:none;background:#141420"></iframe>
                </div>
            </div>
        `;

        const inner = document.getElementById('drive-modal-inner');
        const titleEl = document.getElementById('drive-modal-title');
        const metaPill = document.getElementById('pyq-meta-pill');
        const openLink = document.getElementById('drive-modal-open-link');
        const downloadBtn = document.getElementById('drive-modal-download');
        const fullscreenBtn = document.getElementById('pyq-fullscreen-btn');
        const closeBtn = document.getElementById('drive-modal-close');
        const prevBtn = document.getElementById('pyq-prev-page');
        const nextBtn = document.getElementById('pyq-next-page');
        const pageInput = document.getElementById('pyq-page-input');
        const pageTotalEl = document.getElementById('pyq-page-total');
        const zoomOutBtn = document.getElementById('pyq-zoom-out');
        const zoomInBtn = document.getElementById('pyq-zoom-in');
        const zoomLabel = document.getElementById('pyq-zoom-label');
        const fitWidthBtn = document.getElementById('pyq-fit-width');
        const fitPageBtn = document.getElementById('pyq-fit-page');
        const viewerBody = document.getElementById('pyq-viewer-body');
        const skeleton = document.getElementById('pyq-loading-skeleton');
        const loadingMsg = document.getElementById('pyq-loading-msg');
        const pagesStack = document.getElementById('pyq-pages-stack');
        const fallbackBox = document.getElementById('pyq-fallback-box');
        const fallbackMsg = document.getElementById('pyq-fallback-msg');
        const retryBtn = document.getElementById('pyq-retry-btn');
        const nativeIframeBtn = document.getElementById('pyq-native-iframe-btn');
        const driveFallbackLink = document.getElementById('pyq-drive-fallback-link');
        const fallbackIframe = document.getElementById('drive-iframe');
        const toolbar = document.getElementById('pyq-toolbar');

        const state = {
            sessionId: 0,
            paper: null,
            pdfDoc: null,
            totalPages: 0,
            currentPage: 1,
            fitMode: 'width', // 'width' | 'page' | 'custom'
            scale: 1.0,
            baseViewport: null,
            observer: null,
            renderedScaleByPage: new Map(),
            activeRenderTasks: new Map(),
            isFullscreen: false
        };

        function cancelActiveRenders() {
            for (const task of state.activeRenderTasks.values()) {
                try { task.cancel(); } catch (_) { /* ignore */ }
            }
            state.activeRenderTasks.clear();
            if (state.observer) {
                state.observer.disconnect();
                state.observer = null;
            }
        }

        function computeEffectiveScale() {
            if (!state.baseViewport) return state.scale;
            const availW = Math.max(260, viewerBody.clientWidth - 40);
            const availH = Math.max(300, viewerBody.clientHeight - 44);
            if (state.fitMode === 'width') {
                return Math.min(2.4, Math.max(0.5, availW / state.baseViewport.width));
            }
            if (state.fitMode === 'page') {
                const ratio = Math.min(availW / state.baseViewport.width, availH / state.baseViewport.height);
                return Math.min(2.4, Math.max(0.4, ratio));
            }
            return state.scale;
        }

        function updateToolbarUi() {
            const effScale = computeEffectiveScale();
            zoomLabel.textContent = `${Math.round(effScale * 100)}%`;
            fitWidthBtn.classList.toggle('active', state.fitMode === 'width');
            fitPageBtn.classList.toggle('active', state.fitMode === 'page');
            pageInput.value = String(state.currentPage);
            pageInput.max = String(Math.max(1, state.totalPages));
            pageTotalEl.textContent = state.totalPages ? String(state.totalPages) : '-';
            prevBtn.disabled = state.currentPage <= 1 || state.totalPages === 0;
            nextBtn.disabled = state.currentPage >= state.totalPages || state.totalPages === 0;
        }

        async function renderPageIntoSlot(pageNum, slotEl, sessionId) {
            if (sessionId !== state.sessionId || !state.pdfDoc) return;
            const effScale = computeEffectiveScale();
            if (state.renderedScaleByPage.get(pageNum) === effScale && slotEl.querySelector('canvas')) {
                return;
            }
            if (state.activeRenderTasks.has(pageNum)) {
                try { state.activeRenderTasks.get(pageNum).cancel(); } catch (_) { /* ignore */ }
                state.activeRenderTasks.delete(pageNum);
            }

            try {
                const page = await state.pdfDoc.getPage(pageNum);
                if (sessionId !== state.sessionId) return;

                const viewport = page.getViewport({ scale: effScale });
                const dpr = Math.min(window.devicePixelRatio || 1, 2);

                slotEl.style.width = `${Math.ceil(viewport.width)}px`;
                slotEl.style.height = `${Math.ceil(viewport.height)}px`;
                slotEl.innerHTML = '';

                const canvas = document.createElement('canvas');
                canvas.width = Math.floor(viewport.width * dpr);
                canvas.height = Math.floor(viewport.height * dpr);
                canvas.style.width = `${Math.ceil(viewport.width)}px`;
                canvas.style.height = `${Math.ceil(viewport.height)}px`;

                const ctx = canvas.getContext('2d', { alpha: false });
                if (dpr !== 1) ctx.scale(dpr, dpr);

                slotEl.appendChild(canvas);

                const badge = document.createElement('span');
                badge.className = 'pyq-page-badge';
                badge.textContent = `Page ${pageNum} of ${state.totalPages}`;
                slotEl.appendChild(badge);

                const renderTask = page.render({ canvasContext: ctx, viewport });
                state.activeRenderTasks.set(pageNum, renderTask);
                await renderTask.promise;

                if (sessionId === state.sessionId) {
                    state.renderedScaleByPage.set(pageNum, effScale);
                }
            } catch (err) {
                if (err?.name !== 'RenderingCancelledException') {
                    console.warn(`[PDF Preview] Page ${pageNum} render warning:`, err?.message || err);
                }
            } finally {
                state.activeRenderTasks.delete(pageNum);
            }
        }

        function buildPageSlotsAndObserve(sessionId) {
            cancelActiveRenders();
            state.renderedScaleByPage.clear();
            pagesStack.innerHTML = '';

            const effScale = computeEffectiveScale();
            const estW = state.baseViewport ? Math.ceil(state.baseViewport.width * effScale) : 720;
            const estH = state.baseViewport ? Math.ceil(state.baseViewport.height * effScale) : 960;

            for (let p = 1; p <= state.totalPages; p++) {
                const slot = document.createElement('div');
                slot.className = 'pyq-page-slot';
                slot.dataset.page = String(p);
                slot.style.width = `${estW}px`;
                slot.style.height = `${estH}px`;
                slot.innerHTML = `<div class="pyq-page-placeholder"><div class="spinner-ring" style="width:22px;height:22px;border-width:2px"></div><span>Page ${p}</span></div>`;
                pagesStack.appendChild(slot);
            }

            updateToolbarUi();

            const slots = Array.from(pagesStack.querySelectorAll('.pyq-page-slot'));
            if (slots.length > 0) {
                // Render page 1 immediately for instant first paint, then hide skeleton
                renderPageIntoSlot(1, slots[0], sessionId).then(() => {
                    if (sessionId === state.sessionId) {
                        skeleton.classList.add('hidden');
                    }
                });
            }

            if ('IntersectionObserver' in window) {
                state.observer = new IntersectionObserver((entries) => {
                    let topVisiblePage = null;
                    for (const entry of entries) {
                        const pg = parseInt(entry.target.dataset.page, 10);
                        if (entry.isIntersecting) {
                            renderPageIntoSlot(pg, entry.target, sessionId);
                            if (topVisiblePage === null || pg < topVisiblePage) {
                                topVisiblePage = pg;
                            }
                        }
                    }
                    if (topVisiblePage !== null && sessionId === state.sessionId) {
                        state.currentPage = topVisiblePage;
                        updateToolbarUi();
                    }
                }, { root: viewerBody, rootMargin: '420px 0px', threshold: 0.05 });

                slots.forEach(s => state.observer.observe(s));
            } else {
                slots.forEach((s, idx) => renderPageIntoSlot(idx + 1, s, sessionId));
            }
        }

        function jumpToPage(targetPage) {
            if (!state.totalPages) return;
            const clamped = Math.max(1, Math.min(state.totalPages, parseInt(targetPage, 10) || 1));
            state.currentPage = clamped;
            updateToolbarUi();
            const slot = pagesStack.querySelector(`.pyq-page-slot[data-page="${clamped}"]`);
            if (slot) {
                slot.scrollIntoView({ behavior: 'smooth', block: 'start' });
                renderPageIntoSlot(clamped, slot, state.sessionId);
            }
        }

        function applyZoomChange(newScale, fitMode = 'custom') {
            if (!state.pdfDoc) return;
            state.fitMode = fitMode;
            if (fitMode === 'custom') {
                state.scale = Math.min(2.5, Math.max(0.5, Number(newScale.toFixed(2))));
            }
            const preservePage = state.currentPage;
            buildPageSlotsAndObserve(state.sessionId);
            if (preservePage > 1) {
                const slot = pagesStack.querySelector(`.pyq-page-slot[data-page="${preservePage}"]`);
                if (slot) slot.scrollIntoView({ block: 'start' });
            }
        }

        function showFallback(reasonText, { localUrl = '', sourceUrl = '', allowIframe = true } = {}) {
            skeleton.classList.add('hidden');
            pagesStack.classList.add('hidden');
            toolbar.classList.add('hidden');
            fallbackIframe.classList.add('hidden');
            fallbackBox.classList.remove('hidden');
            fallbackMsg.textContent = reasonText;

            nativeIframeBtn.classList.toggle('hidden', !allowIframe || !localUrl);
            if (sourceUrl && isSafeHref(sourceUrl)) {
                driveFallbackLink.href = sourceUrl;
                driveFallbackLink.classList.remove('hidden');
            } else {
                driveFallbackLink.classList.add('hidden');
            }
        }

        async function openPaperDocument(paperObj, rawFallbackDriveId = '', explicitLabel = '') {
            const sessionId = ++state.sessionId;
            state.paper = paperObj || null;
            state.pdfDoc = null;
            state.totalPages = 0;
            state.currentPage = 1;
            state.fitMode = 'width';
            state.scale = 1.0;
            cancelActiveRenders();

            const localUrl = (paperObj && paperObj.status === 'ready' && paperObj.localPath) ? paperObj.localPath : '';
            const sourceUrl = paperObj?.sourceUrl
                || (isValidDriveId(rawFallbackDriveId) ? `https://drive.google.com/file/d/${encodeURIComponent(rawFallbackDriveId)}/view` : '');

            const displayTitle = explicitLabel || paperObj?.title || 'Document Preview';
            titleEl.textContent = displayTitle;

            const metaBits = [];
            if (paperObj?.courseCode) metaBits.push(paperObj.courseCode);
            if (paperObj?.examType) metaBits.push(paperObj.examType);
            if (paperObj?.year) metaBits.push(paperObj.year);
            if (paperObj?.pageCount) metaBits.push(`${paperObj.pageCount}p`);
            if (metaBits.length > 0) {
                metaPill.textContent = metaBits.join(' • ');
                metaPill.classList.remove('hidden');
            } else {
                metaPill.classList.add('hidden');
            }

            const primaryHref = localUrl || sourceUrl || '#';
            if (isSafeHref(primaryHref)) {
                openLink.href = primaryHref;
                downloadBtn.href = localUrl || (isValidDriveId(rawFallbackDriveId)
                    ? `https://drive.google.com/uc?export=download&id=${encodeURIComponent(rawFallbackDriveId)}`
                    : primaryHref);
                if (localUrl) {
                    const dlName = localUrl.split('/').pop() || 'paper.pdf';
                    downloadBtn.setAttribute('download', dlName);
                }
            }

            // Reset modal state cleanly
            fallbackBox.classList.add('hidden');
            fallbackIframe.classList.add('hidden');
            fallbackIframe.src = 'about:blank';
            pagesStack.innerHTML = '';
            pagesStack.classList.remove('hidden');
            toolbar.classList.remove('hidden');
            loadingMsg.textContent = localUrl ? 'Streaming local PDF page 1…' : 'Loading preview…';
            skeleton.classList.remove('hidden');
            viewerBody.scrollTop = 0;

            modal.classList.add('open');
            document.body.style.overflow = 'hidden';

            if (!localUrl) {
                if (isValidDriveId(rawFallbackDriveId)) {
                    showFallback('Local copy is unavailable; switch to Google Drive viewer or open the original source.', {
                        sourceUrl,
                        allowIframe: false
                    });
                } else {
                    showFallback('Local PDF file reference could not be resolved.', { sourceUrl, allowIframe: false });
                }
                return;
            }

            try {
                let cached = docCache.get(localUrl);
                if (!cached) {
                    const pdfjs = await loadPdfJs();
                    if (sessionId !== state.sessionId) return;

                    const loadingTask = pdfjs.getDocument({
                        url: localUrl,
                        rangeChunkSize: 65536,
                        disableRange: false,
                        disableStream: false,
                        disableAutoFetch: true,
                        standardFontDataUrl: '/vendor/pdfjs/standard_fonts/'
                    });
                    const doc = await loadingTask.promise;
                    if (sessionId !== state.sessionId) {
                        try { if (doc.destroy) doc.destroy(); else loadingTask.destroy(); } catch (_) { /* ignore */ }
                        return;
                    }
                    cached = { doc, loadingTask };
                    cachePutDoc(localUrl, cached);
                }

                state.pdfDoc = cached.doc;
                state.totalPages = cached.doc.numPages || paperObj?.pageCount || 1;
                const p1 = await cached.doc.getPage(1);
                if (sessionId !== state.sessionId) return;

                state.baseViewport = p1.getViewport({ scale: 1.0 });
                buildPageSlotsAndObserve(sessionId);

                if (window.trackFeatureUsage) {
                    window.trackFeatureUsage('PDF Preview', `Opened: ${displayTitle}`);
                }
            } catch (err) {
                if (sessionId !== state.sessionId) return;
                console.warn('[PDF Preview] PDF.js load error:', err);
                showFallback(
                    `Interactive canvas preview could not load (${err?.message || 'PDF stream error'}). Try the built-in browser PDF view or download directly.`,
                    { localUrl, sourceUrl, allowIframe: true }
                );
            }
        }

        window.openPyqPreview = async function (paperRef, explicitLabel = '') {
            await ensureManifestData();
            const resolved = window.PyqManifest ? window.PyqManifest.resolve(paperRef) : null;
            const rawDriveId = resolved?.driveId
                || (isValidDriveId(paperRef) ? paperRef : (String(paperRef || '').match(/\/file\/d\/([^/?#]+)/) || [])[1] || '');
            return openPaperDocument(resolved, rawDriveId, explicitLabel);
        };

        // Backward-compatible global API used by Chatbot & external hooks
        window.openDriveModal = function (fileIdOrRef, label) {
            return window.openPyqPreview(fileIdOrRef, label);
        };

        window.closeDriveModal = function () {
            state.sessionId++;
            cancelActiveRenders();
            if (document.fullscreenElement) {
                document.exitFullscreen().catch(() => {});
            }
            inner.classList.remove('is-fullscreen');
            state.isFullscreen = false;
            modal.classList.remove('open');
            document.body.style.overflow = '';
            setTimeout(() => {
                if (!modal.classList.contains('open')) {
                    pagesStack.innerHTML = '';
                    fallbackIframe.src = 'about:blank';
                }
            }, 300);
        };

        // Toolbar event bindings
        closeBtn.addEventListener('click', window.closeDriveModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) window.closeDriveModal();
        });

        prevBtn.addEventListener('click', () => jumpToPage(state.currentPage - 1));
        nextBtn.addEventListener('click', () => jumpToPage(state.currentPage + 1));
        pageInput.addEventListener('change', () => jumpToPage(pageInput.value));
        pageInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                jumpToPage(pageInput.value);
                pageInput.blur();
            }
        });

        zoomOutBtn.addEventListener('click', () => {
            applyZoomChange(computeEffectiveScale() - 0.15, 'custom');
        });
        zoomInBtn.addEventListener('click', () => {
            applyZoomChange(computeEffectiveScale() + 0.15, 'custom');
        });
        fitWidthBtn.addEventListener('click', () => applyZoomChange(1.0, 'width'));
        fitPageBtn.addEventListener('click', () => applyZoomChange(1.0, 'page'));

        fullscreenBtn.addEventListener('click', () => {
            if (!document.fullscreenElement && inner.requestFullscreen) {
                inner.requestFullscreen().catch(() => {
                    state.isFullscreen = !state.isFullscreen;
                    inner.classList.toggle('is-fullscreen', state.isFullscreen);
                });
            } else if (document.fullscreenElement) {
                document.exitFullscreen().catch(() => {});
            } else {
                state.isFullscreen = !state.isFullscreen;
                inner.classList.toggle('is-fullscreen', state.isFullscreen);
            }
        });

        document.addEventListener('fullscreenchange', () => {
            const active = document.fullscreenElement === inner;
            inner.classList.toggle('is-fullscreen', active);
            state.isFullscreen = active;
            if (modal.classList.contains('open') && state.pdfDoc && state.fitMode !== 'custom') {
                applyZoomChange(1.0, state.fitMode);
            }
        });

        retryBtn.addEventListener('click', () => {
            if (state.paper) {
                openPaperDocument(state.paper, state.paper.driveId, titleEl.textContent);
            }
        });

        nativeIframeBtn.addEventListener('click', () => {
            if (state.paper?.localPath && isSafeHref(state.paper.localPath)) {
                fallbackBox.classList.add('hidden');
                fallbackIframe.src = state.paper.localPath;
                fallbackIframe.classList.remove('hidden');
            }
        });

        // Keyboard shortcuts when preview modal is open
        document.addEventListener('keydown', (e) => {
            if (!modal.classList.contains('open')) return;
            if (e.key === 'Escape') {
                window.closeDriveModal();
                return;
            }
            if (document.activeElement === pageInput) return;

            if (e.key === 'ArrowRight' || e.key === 'PageDown') {
                e.preventDefault();
                jumpToPage(state.currentPage + 1);
            } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
                e.preventDefault();
                jumpToPage(state.currentPage - 1);
            } else if (e.key === '+' || e.key === '=') {
                e.preventDefault();
                applyZoomChange(computeEffectiveScale() + 0.15, 'custom');
            } else if (e.key === '-' || e.key === '_') {
                e.preventDefault();
                applyZoomChange(computeEffectiveScale() - 0.15, 'custom');
            } else if (e.key === '0') {
                e.preventDefault();
                applyZoomChange(1.0, 'width');
            } else if (e.key === 'f' || e.key === 'F') {
                e.preventDefault();
                fullscreenBtn.click();
            }
        });

        // Mobile pinch-to-zoom & horizontal swipe page turning
        let touchPinchStartDist = 0;
        let touchPinchStartScale = 1.0;
        let touchSwipeStartX = 0;
        let touchSwipeStartY = 0;

        viewerBody.addEventListener('touchstart', (e) => {
            if (e.touches.length === 2) {
                const dx = e.touches[0].clientX - e.touches[1].clientX;
                const dy = e.touches[0].clientY - e.touches[1].clientY;
                touchPinchStartDist = Math.hypot(dx, dy);
                touchPinchStartScale = computeEffectiveScale();
            } else if (e.touches.length === 1) {
                touchSwipeStartX = e.touches[0].clientX;
                touchSwipeStartY = e.touches[0].clientY;
            }
        }, { passive: true });

        viewerBody.addEventListener('touchend', (e) => {
            if (touchPinchStartDist > 0 && e.changedTouches.length >= 1 && e.touches.length < 2) {
                touchPinchStartDist = 0;
                return;
            }
            if (e.changedTouches.length === 1 && viewerBody.scrollWidth <= viewerBody.clientWidth + 8) {
                const dx = e.changedTouches[0].clientX - touchSwipeStartX;
                const dy = e.changedTouches[0].clientY - touchSwipeStartY;
                if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.6) {
                    if (dx < 0) jumpToPage(state.currentPage + 1);
                    else jumpToPage(state.currentPage - 1);
                }
            }
        }, { passive: true });

        viewerBody.addEventListener('touchmove', (e) => {
            if (e.touches.length === 2 && touchPinchStartDist > 0) {
                const dx = e.touches[0].clientX - e.touches[1].clientX;
                const dy = e.touches[0].clientY - e.touches[1].clientY;
                const ratio = Math.hypot(dx, dy) / touchPinchStartDist;
                if (Math.abs(ratio - 1) > 0.14) {
                    touchPinchStartDist = Math.hypot(dx, dy);
                    applyZoomChange(touchPinchStartScale * ratio, 'custom');
                    touchPinchStartScale = computeEffectiveScale();
                }
            }
        }, { passive: true });

        // Intercept all PYQ paper clicks globally via centralized manifest resolution
        document.addEventListener('click', (e) => {
            const a = e.target.closest('a[data-paper-id], a.pyq-link, a[href^="/papers/"], a[href*="drive.google.com/file/d/"]');
            if (!a) return;
            if (a.id === 'drive-modal-open-link' || a.id === 'drive-modal-download' || a.id === 'pyq-drive-fallback-link') return;

            e.preventDefault();
            const paperRef = a.getAttribute('data-paper-id') || a.getAttribute('href') || '';
            const cardSubject = a.closest('.subject-card')?.querySelector('.subject-name')?.textContent?.trim()
                || a.closest('.library-item')?.querySelector('h4')?.textContent?.trim()
                || '';
            const spanLabel = (a.querySelector('span') || a).textContent.trim();
            const cleanLabel = (spanLabel && spanLabel !== 'Open Preview' && cardSubject && !spanLabel.includes(cardSubject))
                ? `${cardSubject} — ${spanLabel}`
                : (spanLabel === 'Open Preview' && cardSubject ? cardSubject : spanLabel);
            window.openPyqPreview(paperRef, cleanLabel);
        }, true);

        // Refit on desktop resize when in Fit mode
        let resizeTimer = null;
        window.addEventListener('resize', () => {
            if (!modal.classList.contains('open') || !state.pdfDoc || state.fitMode === 'custom') return;
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => applyZoomChange(1.0, state.fitMode), 160);
        });
    });

    // ===========================================
    // 3. COURSE PROMO TOOLTIP ON PYQ CLICK
    // ===========================================
    (function initCoursePromo() {
        const promoCount = {};
        const MAX_PER_SUBJECT = 2;

        const courseMap = {
            'Engineering Calculus': 'https://www.skillsseekers.com/courses/Engineering-Calculus--6a9c33c23281b0338cfbb9a9',
            'Calculus': 'https://www.skillsseekers.com/courses/Engineering-Calculus--6a9c33c23281b0338cfbb9a9',
            'Electronics': 'https://www.skillsseekers.com/courses/ECE-END-TERM-EXPRESS-TUTORIAL-SHEETS--PYQ-SOLVED--6aa528bbd7479e875f3051ac',
            'ECE': 'https://www.skillsseekers.com/courses/ECE-END-TERM-EXPRESS-TUTORIAL-SHEETS--PYQ-SOLVED--6aa528bbd7479e875f3051ac',
            'Mechanics & Electromagnetism': 'https://www.skillsseekers.com/courses/Mechanics-End-Term-Express-Crash-Course-67c81c40eadd7267af53e1ad',
            'Computational Thinking': 'https://www.skillsseekers.com/courses/Computational-Thinking--Programming-Python--End-Term-Express--Theory--Fully-Solved-Tutorials-6aa14fb0e357b92628dea76d',
            'Python': 'https://www.skillsseekers.com/courses/Computational-Thinking--Programming-Python--End-Term-Express--Theory--Fully-Solved-Tutorials-6aa14fb0e357b92628dea76d',
            'Linear Algebra & ODE': 'https://www.skillsseekers.com/courses/Digital-Design--Linear-Algebra--Discrete-Mathematics-Complete-End-Term-Courses-69e07c89d5bf1319ba104a81',
            'OOP (Java)': 'https://www.skillsseekers.com/courses',
            'Discrete Mathematics': 'https://www.skillsseekers.com/courses/Digital-Design--Linear-Algebra--Discrete-Mathematics-Complete-End-Term-Courses-69e07c89d5bf1319ba104a81',
            'Digital Design': 'https://www.skillsseekers.com/courses/Digital-Design--Lectures--Notes--Question-Banks--PYP--65f3c32854bc821a1192472f',
            'IMS': 'https://www.skillsseekers.com/courses/IMS-End-Sem-Course--Theory--Questions-Practice-67499a62a0101406538b095b',
            'Data Structures (C++)': 'https://www.skillsseekers.com/courses/Data-Structures-using-Cpp-Express-Crash-Course-6a84b55b3c9a5e1bd7515ef0',
            'Data Structures': 'https://www.skillsseekers.com/courses/Data-Structures-using-Cpp-Express-Crash-Course-6a84b55b3c9a5e1bd7515ef0',
            'SML (Machine Learning)': 'https://www.skillsseekers.com/courses/Statistical-Machine-Learning-Mid-End-Term-Crash-Course-6a8422844b93a4aeead5c37e',
            'Data Analysis using Python': 'https://www.skillsseekers.com/courses/Data-Analysis-Using-Python-End--Term-Course-2026-6a8bd1747013957d7e8ec6ef',
            'Data Analysis (Python)': 'https://www.skillsseekers.com/courses/Data-Analysis-Using-Python-End--Term-Course-2026-6a8bd1747013957d7e8ec6ef',
            'Probability & Statistics': 'https://www.skillsseekers.com/courses/Probability-and-Statistics-End-Term-Express-Crash-Course-68f24c05943a5543bdb86135',
            'Microprocessors & Computer Architecture': 'https://www.skillsseekers.com/courses/Microprocessors-and-Computer-Architecture-Mid-Term-Express-Crash-Course-69628f196254b83697fd78e7',
            'Microprocessors & CA': 'https://www.skillsseekers.com/courses/Microprocessors-and-Computer-Architecture-Mid-Term-Express-Crash-Course-69628f196254b83697fd78e7',
            'Design & Analysis of Algorithms': 'https://www.skillsseekers.com/courses/Design-and-Analysis-of-Algorithms--FULL-SYLLABUS--For-Placement-Preparations-Very-Important---Full-Mid-Sem-End-Sem-6975cddfcbf54f7e05ec38ff',
            'DAA (Algorithms)': 'https://www.skillsseekers.com/courses/Design-and-Analysis-of-Algorithms--FULL-SYLLABUS--For-Placement-Preparations-Very-Important---Full-Mid-Sem-End-Sem-6975cddfcbf54f7e05ec38ff',
            'DAA': 'https://www.skillsseekers.com/courses/Design-and-Analysis-of-Algorithms--FULL-SYLLABUS--For-Placement-Preparations-Very-Important---Full-Mid-Sem-End-Sem-6975cddfcbf54f7e05ec38ff',
            'Computer Networks': 'https://www.skillsseekers.com/courses/Computer-Network-End-Sem-Course--THEORY--PRACTICE--PYQS-67fbad4d1712547038d3df19',
            'Operating Systems': 'https://www.skillsseekers.com/courses/Operating-Systems-Mid-Term-Express-Crash-Course-695d4f66949d112b79278602',
            'Artificial Intelligence & ML': 'https://www.skillsseekers.com/courses/Artificial-Intelligence-and-Machine-Learning-AI-ML-End-Term-Express-Crash-Course-6a95a23c75430a992a01d943',
            'AI & ML': 'https://www.skillsseekers.com/courses/Artificial-Intelligence-and-Machine-Learning-AI-ML-End-Term-Express-Crash-Course-6a95a23c75430a992a01d943',
            'CSET 312': 'https://www.skillsseekers.com/courses/CSET-312---AIML-End-SEM-Prep-69d7eae1c8ed5dbf5d44f309',
            'Environment': 'https://www.skillsseekers.com/courses',
            'Automata / Theory of Computation': 'https://www.skillsseekers.com/courses/Automata-Theory-and-Computability--End-Sem-Sprint--6912054225c39a250b05a0e2',
            'Automata': 'https://www.skillsseekers.com/courses/Automata-Theory-and-Computability--End-Sem-Sprint--6912054225c39a250b05a0e2',
            'Intelligent Model Design': 'https://www.skillsseekers.com/courses/Intelligent-Model-Design-using-AI-Mid--End-Term-Express-Crash-Course-6a842303a33bff187396bfde',
            'Natural Language Processing': 'https://www.skillsseekers.com/courses',
            'Software Project Management': 'https://www.skillsseekers.com/courses',
            'AI and Society': 'https://www.skillsseekers.com/courses'
        };

        const FALLBACK_URL = 'https://www.skillsseekers.com/courses';

        function getCourseUrl(subjectName) {
            const key = subjectName.trim();
            if (courseMap[key]) return courseMap[key];
            for (const [mapKey, url] of Object.entries(courseMap)) {
                if (key.toLowerCase().includes(mapKey.toLowerCase()) || mapKey.toLowerCase().includes(key.toLowerCase())) {
                    return url;
                }
            }
            return FALLBACK_URL;
        }

        const messages = [
            (subj) => `Ace ${subj}! Get the full crash course.`,
            (subj) => `PYQs + the ${subj} video course = guaranteed results.`,
            (subj) => `Want solved explanations for ${subj}? Check out the course.`
        ];

        function showPromo(x, y, subjectName) {
            const key = subjectName.trim();
            if (!promoCount[key]) promoCount[key] = 0;
            if (promoCount[key] >= MAX_PER_SUBJECT) return;
            promoCount[key]++;

            const old = document.querySelector('.course-promo-tip');
            if (old) old.remove();

            const msgFn = messages[Math.floor(Math.random() * messages.length)];
            const shortName = key.length > 30 ? key.substring(0, 28) + '\u2026' : key;
            const courseUrl = getCourseUrl(key);
            if (!isSafeHref(courseUrl)) return;

            const tip = document.createElement('div');
            tip.className = 'course-promo-tip';

            const closeBtn = document.createElement('button');
            closeBtn.className = 'promo-close';
            closeBtn.title = 'Dismiss';
            closeBtn.textContent = '✕';
            closeBtn.addEventListener('click', () => {
                tip.classList.add('fade-out');
                setTimeout(() => tip.remove(), 300);
            });

            const iconDiv = document.createElement('div');
            iconDiv.className = 'promo-icon';
            iconDiv.innerHTML = '<i class="ph-fill ph-play-circle"></i>';

            const body = document.createElement('div');
            body.className = 'promo-body';

            const text = document.createElement('p');
            text.className = 'promo-text';
            text.textContent = msgFn(shortName);

            const link = document.createElement('a');
            link.className = 'promo-link';
            link.href = courseUrl;
            link.target = '_blank';
            link.rel = 'noopener';
            link.innerHTML = 'View Course <i class="ph-bold ph-arrow-right"></i>';

            body.appendChild(text);
            body.appendChild(link);
            tip.appendChild(closeBtn);
            tip.appendChild(iconDiv);
            tip.appendChild(body);

            document.body.appendChild(tip);

            const tipW = 280, tipH = 70;
            let posX = x + 16;
            let posY = y - tipH - 12;

            if (posX + tipW > window.innerWidth - 12) { posX = x - tipW - 16; }
            if (posY < 12) { posY = y + 20; }

            tip.style.left = posX + 'px';
            tip.style.top = posY + 'px';

            setTimeout(() => {
                if (tip.parentNode) {
                    tip.classList.add('fade-out');
                    setTimeout(() => tip.remove(), 300);
                }
            }, 8000);
        }

        document.addEventListener('click', function (e) {
            const link = e.target.closest('.subject-card a[data-paper-id], .subject-card a.pyq-link, .subject-card a[href^="/papers/"], .subject-card a[href*="drive.google.com"]');
            if (!link) return;
            const card = link.closest('.subject-card');
            if (!card) return;
            const nameEl = card.querySelector('.subject-name');
            if (!nameEl) return;
            const subjectName = nameEl.textContent.trim();

            setTimeout(() => {
                showPromo(e.clientX, e.clientY, subjectName);
            }, 400);
        }, true);
    })();
})();
