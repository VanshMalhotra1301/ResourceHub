#!/usr/bin/env node
/**
 * Skills Seekers PYQ Automated Importer & Manifest Builder
 *
 * Repeatable, idempotent utility that:
 * 1. Reads PYQ entries from backups/pyq-metadata-backup.json or js/chatbot-kb.js
 * 2. Downloads PDFs from Google Drive (handling share URLs, redirects, cookies, confirm forms)
 * 3. Strictly validates PDF headers and parses real page counts + page-1 course codes via PDF.js
 * 4. Deduplicates identical binaries via SHA-256 content hashes
 * 5. Organizes PDFs cleanly under /papers/{course_code}/{subject}/{exam_type}/{year}/{filename}.pdf
 * 6. Emits data/pyq-manifest.json, js/pyq-manifest.js, reports/pyq-import-report.{json,md}, and DB seed SQL
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { pathToFileURL } = require('url');

const ROOT_DIR = path.resolve(__dirname, '..');
const PAPERS_DIR = path.join(ROOT_DIR, 'papers');
const DATA_DIR = path.join(ROOT_DIR, 'data');
const REPORTS_DIR = path.join(ROOT_DIR, 'reports');
const BACKUP_FILE = path.join(ROOT_DIR, 'backups', 'pyq-metadata-backup.json');
const MANIFEST_JSON_PATH = path.join(DATA_DIR, 'pyq-manifest.json');
const MANIFEST_BROWSER_JS_PATH = path.join(ROOT_DIR, 'js', 'pyq-manifest.js');
const REPORT_JSON_PATH = path.join(REPORTS_DIR, 'pyq-import-report.json');
const REPORT_MD_PATH = path.join(REPORTS_DIR, 'pyq-import-report.md');
const SQL_MIGRATION_PATH = path.join(ROOT_DIR, 'db', 'migrations', '005_pyq_papers_manifest.sql');

const KNOWN_HTML_CODES = {
    'AI & ML': 'CSET312'
};

function parseCliArgs(argv) {
    const args = new Set(argv.slice(2));
    return {
        force: args.has('--force'),
        retryFailed: args.has('--retry-failed'),
        manifestOnly: args.has('--manifest-only'),
        dryRun: args.has('--dry-run'),
        concurrency: 5
    };
}

function extractDriveId(urlOrId) {
    if (!urlOrId) return '';
    const str = String(urlOrId).trim();
    if (/^[a-zA-Z0-9_-]{15,80}$/.test(str)) return str;
    const m = str.match(/\/d\/([a-zA-Z0-9_-]+)|[?&]id=([a-zA-Z0-9_-]+)/);
    return m ? (m[1] || m[2] || '') : '';
}

function sanitizeSegment(input, fallback = 'General') {
    const cleaned = String(input || '')
        .replace(/&/g, ' and ')
        .replace(/[()/\\:*?"<>|,]+/g, ' ')
        .replace(/[^a-zA-Z0-9\s_-]+/g, ' ')
        .trim()
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .replace(/^[-_]+|[-_]+$/g, '');
    return cleaned || fallback;
}

function normalizeExamInfo(typeStr = '', paperTitle = '') {
    const combined = `${typeStr} ${paperTitle}`.toLowerCase();
    let examType = 'Exam';
    let examCompact = 'Exam';

    if (combined.includes('quiz')) {
        examType = 'Quiz';
        examCompact = 'Quiz';
    } else if (combined.includes('makeup') || combined.includes('make-up')) {
        examType = combined.includes('mid') ? 'Mid-Term-Makeup' : 'End-Term-Makeup';
        examCompact = combined.includes('mid') ? 'MidTerm_Makeup' : 'EndTerm_Makeup';
    } else if (combined.includes('suppli') || combined.includes('supplementary')) {
        examType = 'End-Term-Supplementary';
        examCompact = 'EndTerm_Suppli';
    } else if (combined.includes('mid')) {
        examType = 'Mid-Term';
        examCompact = 'MidTerm';
    } else if (combined.includes('end')) {
        examType = 'End-Term';
        examCompact = 'EndTerm';
    }

    let variant = '';
    if (combined.includes('even sem')) variant = 'EvenSem';
    else if (combined.includes('odd sem')) variant = 'OddSem';
    else if (combined.includes('set a')) variant = 'SetA';
    else if (combined.includes('set b')) variant = 'SetB';

    return { examType, examCompact, variant };
}

function extractCourseCodeFromText(text) {
    if (!text) return '';
    // Match university course codes like CSET344, CSET 202, EMAT101L, EPHY111L, EECE102L, etc.
    const matches = String(text).match(/\b(CSET|EMAT|EPHY|EECE|EENG|MECH|CBCA|MBBT|CLLB|EHSS|ENVS|ECSE)\s*-?\s*(\d{3}[A-Z]?)\b/gi);
    if (!matches || matches.length === 0) return '';
    return matches[0].toUpperCase().replace(/[^A-Z0-9]/g, '');
}

function buildFallbackCourseCode(subject, semester) {
    const semPart = Number.isFinite(Number(semester)) && Number(semester) > 0 ? `SEM${semester}` : 'BU';
    const words = String(subject || '')
        .replace(/[^a-zA-Z0-9\s]/g, ' ')
        .trim()
        .split(/\s+/)
        .filter(Boolean);
    const shortTag = words.length === 1
        ? words[0].slice(0, 5).toUpperCase()
        : words.map(w => w[0]).join('').slice(0, 5).toUpperCase();
    return `${semPart}-${shortTag || 'PYQ'}`;
}

function createStablePaperId(entry, usedIds) {
    const sem = (entry.semesters && entry.semesters[0]) || entry.semester || 0;
    const { examType, variant } = normalizeExamInfo(entry.type, entry.paperTitle);
    const parts = [
        sem ? `sem${sem}` : 'pyq',
        sanitizeSegment(entry.subject).toLowerCase(),
        sanitizeSegment(examType).toLowerCase(),
        String(entry.year || 'unknown').replace(/[^0-9a-z]/gi, ''),
        variant ? sanitizeSegment(variant).toLowerCase() : ''
    ].filter(Boolean);
    let baseId = parts.join('-').replace(/-+/g, '-');
    if (usedIds.has(baseId)) {
        const suffix = (entry.driveId || 'x').slice(-6).toLowerCase();
        baseId = `${baseId}-${suffix}`;
    }
    let finalId = baseId;
    let n = 2;
    while (usedIds.has(finalId)) {
        finalId = `${baseId}-${n++}`;
    }
    usedIds.add(finalId);
    return finalId;
}

function mergeCookies(jar, setCookieHeaders) {
    if (!Array.isArray(setCookieHeaders)) return;
    for (const raw of setCookieHeaders) {
        const kv = String(raw || '').split(';')[0];
        const eqIdx = kv.indexOf('=');
        if (eqIdx > 0) {
            jar.set(kv.slice(0, eqIdx).trim(), kv.slice(eqIdx + 1).trim());
        }
    }
}

function serializeCookies(jar) {
    if (!jar.size) return '';
    return Array.from(jar.entries()).map(([k, v]) => `${k}=${v}`).join('; ');
}

async function fetchWithCookies(url, jar, timeoutMs = 45000, maxRedirects = 8) {
    let currentUrl = url;
    for (let hop = 0; hop <= maxRedirects; hop++) {
        const headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
            'Accept': 'application/pdf,application/octet-stream,text/html;q=0.9,*/*;q=0.8'
        };
        const cookieStr = serializeCookies(jar);
        if (cookieStr) headers['Cookie'] = cookieStr;

        const res = await fetch(currentUrl, {
            method: 'GET',
            headers,
            redirect: 'manual',
            signal: AbortSignal.timeout(timeoutMs)
        });

        const setCookies = typeof res.headers.getSetCookie === 'function'
            ? res.headers.getSetCookie()
            : [];
        mergeCookies(jar, setCookies);

        if ([301, 302, 303, 307, 308].includes(res.status)) {
            const loc = res.headers.get('location');
            if (!loc) return { status: res.status, url: currentUrl, headers: res.headers, buffer: Buffer.alloc(0) };
            const nextUrl = new URL(loc, currentUrl).toString();
            if (nextUrl.includes('accounts.google.com')) {
                return { status: 403, authRedirect: true, url: nextUrl, headers: res.headers, buffer: Buffer.alloc(0) };
            }
            currentUrl = nextUrl;
            continue;
        }

        const arrBuf = await res.arrayBuffer();
        return {
            status: res.status,
            url: currentUrl,
            headers: res.headers,
            buffer: Buffer.from(arrBuf)
        };
    }
    throw new Error('Too many redirects');
}

function parseDriveConfirmForm(html) {
    if (!html) return null;
    const actionMatch = html.match(/id="download-form"[^>]*action="([^"]+)"/i)
        || html.match(/action="(https:\/\/drive\.usercontent\.google\.com\/download[^"]*)"/i);
    if (!actionMatch) {
        const confirmMatch = html.match(/confirm=([0-9A-Za-z_-]+)/);
        return confirmMatch ? { confirm: confirmMatch[1] } : null;
    }

    const action = actionMatch[1].replace(/&amp;/g, '&');
    const urlObj = new URL(action);
    const inputRe = /<input[^>]+type=["']hidden["'][^>]*>/gi;
    let m;
    while ((m = inputRe.exec(html)) !== null) {
        const nameM = m[0].match(/name=["']([^"']+)["']/i);
        const valM = m[0].match(/value=["']([^"']*)["']/i);
        if (nameM && valM) {
            urlObj.searchParams.set(nameM[1], valM[1]);
        }
    }
    return { actionUrl: urlObj.toString() };
}

function hasPdfSignature(buffer) {
    if (!Buffer.isBuffer(buffer) || buffer.length < 256) return false;
    const head = buffer.subarray(0, Math.min(1024, buffer.length)).toString('latin1');
    return head.includes('%PDF-');
}

async function downloadDrivePdf(driveId) {
    const candidateUrls = [
        `https://drive.usercontent.google.com/download?id=${encodeURIComponent(driveId)}&export=download&confirm=t`,
        `https://drive.google.com/uc?export=download&id=${encodeURIComponent(driveId)}`
    ];

    let lastError = null;
    for (let attempt = 1; attempt <= 3; attempt++) {
        const jar = new Map();
        for (const baseUrl of candidateUrls) {
            try {
                let resp = await fetchWithCookies(baseUrl, jar, 45000);
                if (resp.authRedirect) {
                    return { ok: false, reason: 'inaccessible_auth_required', error: 'Google Drive file requires authentication / permission.' };
                }
                if (resp.status === 404) {
                    return { ok: false, reason: 'not_found_404', error: 'Google Drive returned 404 Not Found.' };
                }

                if (hasPdfSignature(resp.buffer)) {
                    return { ok: true, buffer: resp.buffer };
                }

                // Handle virus scan / large file warning HTML form
                const contentType = (resp.headers.get('content-type') || '').toLowerCase();
                if (contentType.includes('text/html') || resp.buffer.subarray(0, 512).toString('utf8').includes('<html')) {
                    const html = resp.buffer.toString('utf8');
                    if (/you need access|request access|sign in/i.test(html)) {
                        return { ok: false, reason: 'inaccessible_auth_required', error: 'Google Drive sharing permission restricted.' };
                    }
                    if (/sorry, the file you have requested does not exist|error 404/i.test(html)) {
                        return { ok: false, reason: 'not_found_404', error: 'Google Drive reported file does not exist.' };
                    }

                    const formInfo = parseDriveConfirmForm(html);
                    const confirmUrl = formInfo?.actionUrl
                        || (formInfo?.confirm
                            ? `https://drive.usercontent.google.com/download?id=${encodeURIComponent(driveId)}&export=download&confirm=${encodeURIComponent(formInfo.confirm)}`
                            : null);

                    if (confirmUrl) {
                        resp = await fetchWithCookies(confirmUrl, jar, 45000);
                        if (hasPdfSignature(resp.buffer)) {
                            return { ok: true, buffer: resp.buffer };
                        }
                    }

                    lastError = { ok: false, reason: 'html_error_page', error: `Received HTML page instead of PDF (HTTP ${resp.status})` };
                } else {
                    lastError = { ok: false, reason: 'invalid_pdf_header', error: `Response lacked %PDF- signature (HTTP ${resp.status}, ${contentType || 'unknown MIME'})` };
                }
            } catch (err) {
                lastError = { ok: false, reason: 'network_error', error: err.message || String(err) };
            }
        }
        if (attempt < 3) {
            await new Promise(r => setTimeout(r, 800 * attempt));
        }
    }

    return lastError || { ok: false, reason: 'download_failed', error: 'Unknown download error' };
}

async function inspectPdf(pdfjs, buffer) {
    if (!hasPdfSignature(buffer)) {
        return { valid: false, error: 'Missing %PDF- magic header' };
    }
    const loadingTask = pdfjs.getDocument({
        data: new Uint8Array(buffer),
        verbosity: 0,
        useSystemFonts: true,
        standardFontDataUrl: pathToFileURL(path.join(ROOT_DIR, 'node_modules', 'pdfjs-dist', 'standard_fonts') + path.sep).href
    });
    const doc = await loadingTask.promise;
    const pageCount = doc.numPages || 0;
    let firstPageText = '';
    try {
        if (pageCount >= 1) {
            const p1 = await doc.getPage(1);
            const tc = await p1.getTextContent();
            firstPageText = (tc.items || []).map(it => it.str || '').join(' ').slice(0, 2000);
        }
    } catch (_) {
        firstPageText = '';
    }
    if (typeof doc.destroy === 'function') {
        await doc.destroy();
    } else if (typeof loadingTask.destroy === 'function') {
        await loadingTask.destroy();
    }
    if (pageCount <= 0) {
        return { valid: false, error: 'PDF contains 0 pages' };
    }
    return {
        valid: true,
        pageCount,
        printedCourseCode: extractCourseCodeFromText(firstPageText),
        firstPagePreview: firstPageText.slice(0, 220)
    };
}

function loadSourceCatalog() {
    if (fs.existsSync(BACKUP_FILE)) {
        const raw = JSON.parse(fs.readFileSync(BACKUP_FILE, 'utf8'));
        if (Array.isArray(raw.papers) && raw.papers.length > 0) {
            return raw.papers;
        }
    }
    const kb = require(path.join(ROOT_DIR, 'js', 'chatbot-kb.js'));
    return kb.library || [];
}

function generateSqlSeed(manifest) {
    const esc = (val) => {
        if (val === null || val === undefined) return 'NULL';
        return `'${String(val).replace(/'/g, "''")}'`;
    };
    const arrSql = (arr) => {
        const list = (arr || []).map(n => parseInt(n, 10)).filter(Number.isFinite);
        return `ARRAY[${list.join(',')}]::INTEGER[]`;
    };

    const lines = [
        '-- ============================================================================',
        '-- Skills Seekers PYQ Local Paper Storage & Manifest (005)',
        '-- Strictly additive, idempotent migration preserving all existing tables & data.',
        '-- ============================================================================',
        '',
        'CREATE TABLE IF NOT EXISTS public.pyq_papers (',
        '    id TEXT PRIMARY KEY,',
        '    drive_id TEXT UNIQUE,',
        '    course_code TEXT NOT NULL,',
        '    subject TEXT NOT NULL,',
        '    display_subject TEXT NOT NULL,',
        '    semester INTEGER NOT NULL CHECK (semester BETWEEN 1 AND 8),',
        '    semesters INTEGER[] NOT NULL DEFAULT ARRAY[1]::INTEGER[],',
        '    exam_type TEXT NOT NULL,',
        '    exam_year TEXT NOT NULL,',
        '    paper_title TEXT NOT NULL,',
        '    title TEXT NOT NULL,',
        '    set_variant TEXT DEFAULT \'\',',
        '    local_path TEXT,',
        '    source_url TEXT NOT NULL,',
        '    sha256 TEXT,',
        '    file_size_bytes BIGINT,',
        '    page_count INTEGER,',
        '    import_status TEXT NOT NULL DEFAULT \'ready\',',
        '    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),',
        '    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()',
        ');',
        '',
        'CREATE INDEX IF NOT EXISTS idx_pyq_papers_sem_subject ON public.pyq_papers (semester, subject, exam_year DESC);',
        'CREATE INDEX IF NOT EXISTS idx_pyq_papers_course_code ON public.pyq_papers (course_code);',
        'CREATE INDEX IF NOT EXISTS idx_pyq_papers_sha256 ON public.pyq_papers (sha256);',
        '',
        'ALTER TABLE public.pyq_papers ENABLE ROW LEVEL SECURITY;',
        '',
        'DO $$',
        'BEGIN',
        '    IF NOT EXISTS (',
        '        SELECT 1 FROM pg_policies WHERE schemaname = \'public\' AND tablename = \'pyq_papers\' AND policyname = \'pyq_papers_public_read\'',
        '    ) THEN',
        '        CREATE POLICY pyq_papers_public_read ON public.pyq_papers FOR SELECT USING (true);',
        '    END IF;',
        'END $$;',
        '',
        'GRANT SELECT ON public.pyq_papers TO anon, authenticated;',
        '',
        '-- Upsert verified local paper manifest records idempotently'
    ];

    for (const p of manifest.papers) {
        lines.push(
            `INSERT INTO public.pyq_papers (` +
            `id, drive_id, course_code, subject, display_subject, semester, semesters, exam_type, exam_year, ` +
            `paper_title, title, set_variant, local_path, source_url, sha256, file_size_bytes, page_count, import_status` +
            `) VALUES (` +
            `${esc(p.id)}, ${esc(p.driveId)}, ${esc(p.courseCode)}, ${esc(p.subject)}, ${esc(p.displaySubject)}, ` +
            `${Number(p.semester) || 1}, ${arrSql(p.semesters)}, ${esc(p.examType)}, ${esc(p.year)}, ` +
            `${esc(p.paperTitle)}, ${esc(p.title)}, ${esc(p.setVariant || '')}, ${esc(p.localPath || '')}, ` +
            `${esc(p.sourceUrl)}, ${esc(p.sha256 || null)}, ${p.fileSizeBytes ?? 'NULL'}, ${p.pageCount ?? 'NULL'}, ${esc(p.status)}` +
            `) ON CONFLICT (id) DO UPDATE SET ` +
            `course_code = EXCLUDED.course_code, local_path = EXCLUDED.local_path, sha256 = EXCLUDED.sha256, ` +
            `file_size_bytes = EXCLUDED.file_size_bytes, page_count = EXCLUDED.page_count, import_status = EXCLUDED.import_status, updated_at = NOW();`
        );
    }

    fs.mkdirSync(path.dirname(SQL_MIGRATION_PATH), { recursive: true });
    fs.writeFileSync(SQL_MIGRATION_PATH, lines.join('\n') + '\n', 'utf8');
}

function writeBrowserManifest(manifest) {
    const payload = {
        generatedAt: manifest.generatedAt,
        totalPapers: manifest.papers.length,
        papers: manifest.papers
    };
    const js = `/**\n * Centralized PYQ Local Paper Manifest (Auto-generated by scripts/import-pyq-papers.js)\n */\n(function (global) {\n    const MANIFEST = ${JSON.stringify(payload, null, 2)};\n\n    const byId = new Map();\n    const byDriveId = new Map();\n    const byLocalPath = new Map();\n\n    for (const p of MANIFEST.papers) {\n        byId.set(p.id, p);\n        if (p.driveId) byDriveId.set(p.driveId, p);\n        if (p.localPath) byLocalPath.set(p.localPath, p);\n    }\n\n    function extractDriveId(url) {\n        if (!url) return '';\n        const m = String(url).match(/\\/d\\/([a-zA-Z0-9_-]+)|[?&]id=([a-zA-Z0-9_-]+)/);\n        return m ? (m[1] || m[2] || '') : '';\n    }\n\n    function normalizePathname(url) {\n        try {\n            const parsed = new URL(url, global.location ? global.location.origin : 'https://localhost');\n            return parsed.pathname;\n        } catch (_) {\n            return String(url || '').split('?')[0].split('#')[0];\n        }\n    }\n\n    const api = {\n        version: MANIFEST.generatedAt,\n        papers: MANIFEST.papers,\n        getById: (id) => byId.get(id) || null,\n        getByDriveId: (driveId) => byDriveId.get(driveId) || null,\n        resolve: (ref) => {\n            if (!ref) return null;\n            if (byId.has(ref)) return byId.get(ref);\n            if (byDriveId.has(ref)) return byDriveId.get(ref);\n            const pathOnly = normalizePathname(ref);\n            if (byLocalPath.has(pathOnly)) return byLocalPath.get(pathOnly);\n            const dId = extractDriveId(ref);\n            if (dId && byDriveId.has(dId)) return byDriveId.get(dId);\n            return null;\n        }\n    };\n\n    if (typeof module !== 'undefined' && module.exports) {\n        module.exports = api;\n    }\n    global.PyqManifest = api;\n})(typeof window !== 'undefined' ? window : globalThis);\n`;
    fs.writeFileSync(MANIFEST_BROWSER_JS_PATH, js, 'utf8');
}

function buildMarkdownReport(report) {
    const lines = [
        '# PYQ PDF Import & Storage Report',
        '',
        `- **Generated:** ${report.generatedAt}`,
        `- **Total Source Records:** ${report.summary.totalPapers}`,
        `- **Ready (Downloaded Fresh):** ${report.summary.downloadedCount}`,
        `- **Ready (Existing Verified Cache):** ${report.summary.existingCount}`,
        `- **Unique PDF Files Stored on Disk:** ${report.summary.uniqueFilesOnDisk}`,
        `- **Duplicate Content Hashes Detected:** ${report.summary.duplicateContentCount}`,
        `- **Failed / Inaccessible / Invalid:** ${report.summary.failedCount}`,
        `- **Total Disk Storage:** ${report.summary.totalMB} MB (${report.summary.totalBytes} bytes)`,
        `- **Largest Single PDF:** ${report.summary.largestFile ? `${report.summary.largestFile.localPath} (${report.summary.largestFile.sizeMB} MB)` : 'N/A'}`,
        `- **Vercel & Git Compatibility Check:** ${report.summary.deploymentNote}`,
        '',
        '## Per-Paper Verification Table',
        '',
        '| # | ID | Course | Subject | Exam | Year | Status | Pages | Size (KB) | Local Path |',
        '|---:|---|---|---|---|---|---|---:|---:|---|'
    ];

    report.items.forEach((it, idx) => {
        const kb = it.fileSizeBytes ? Math.round(it.fileSizeBytes / 1024) : 0;
        lines.push(`| ${idx + 1} | \`${it.id}\` | ${it.courseCode} | ${it.subject} | ${it.examType} | ${it.year} | **${it.status}** | ${it.pageCount || '-'} | ${kb} | \`${it.localPath || it.error || '-'}\` |`);
    });

    if (report.failures.length > 0) {
        lines.push('', '## Failures & Inaccessible Files', '');
        for (const f of report.failures) {
            lines.push(`- **${f.title}** (\`${f.driveId}\`): \`${f.reason}\` — ${f.error}`);
        }
    }

    return lines.join('\n') + '\n';
}

async function main() {
    const opts = parseCliArgs(process.argv);
    const pdfjs = await import(pathToFileURL(path.join(ROOT_DIR, 'node_modules', 'pdfjs-dist', 'legacy', 'build', 'pdf.mjs')).href);

    const sourceEntries = loadSourceCatalog();
    const existingManifest = fs.existsSync(MANIFEST_JSON_PATH)
        ? JSON.parse(fs.readFileSync(MANIFEST_JSON_PATH, 'utf8'))
        : { papers: [] };
    const prevByDriveId = new Map((existingManifest.papers || []).map(p => [p.driveId, p]));

    fs.mkdirSync(PAPERS_DIR, { recursive: true });
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.mkdirSync(REPORTS_DIR, { recursive: true });

    const usedIds = new Set();
    const prepared = sourceEntries.map((entry) => {
        const driveId = entry.driveId || extractDriveId(entry.url);
        const sem = (entry.semesters && entry.semesters[0]) || entry.semester || 1;
        const examInfo = normalizeExamInfo(entry.type, entry.paperTitle);
        const prev = prevByDriveId.get(driveId);
        const id = prev?.id && !usedIds.has(prev.id)
            ? (usedIds.add(prev.id), prev.id)
            : createStablePaperId({ ...entry, driveId }, usedIds);

        return {
            id,
            driveId,
            sourceUrl: entry.url,
            subject: entry.subject,
            displaySubject: entry.displaySubject || entry.subject,
            semester: sem,
            semesters: Array.isArray(entry.semesters) && entry.semesters.length ? entry.semesters : [sem],
            rawType: entry.type,
            examType: examInfo.examType,
            examCompact: examInfo.examCompact,
            setVariant: examInfo.variant,
            year: String(entry.year || ''),
            paperTitle: entry.paperTitle || `${entry.type} ${entry.year}`,
            title: entry.title || `${entry.subject} — ${entry.paperTitle || `${entry.type} ${entry.year}`}`,
            prev
        };
    });

    // Pass 1: Acquire & verify PDF bytes in bounded concurrent workers
    const results = new Array(prepared.length);
    let cursor = 0;

    async function worker() {
        while (cursor < prepared.length) {
            const index = cursor++;
            const item = prepared[index];

            // Idempotent cache check: reuse existing verified local file if present and matching SHA-256
            if (!opts.force && item.prev?.localPath && item.prev?.sha256) {
                const absPrev = path.join(ROOT_DIR, item.prev.localPath.replace(/^\//, ''));
                if (fs.existsSync(absPrev)) {
                    const buf = fs.readFileSync(absPrev);
                    const sha = crypto.createHash('sha256').update(buf).digest('hex');
                    if (sha === item.prev.sha256 && hasPdfSignature(buf)) {
                        const inspected = await inspectPdf(pdfjs, buf);
                        if (inspected.valid) {
                            results[index] = {
                                item,
                                status: 'existing_verified',
                                buffer: buf,
                                sha256: sha,
                                sizeBytes: buf.length,
                                pageCount: inspected.pageCount,
                                printedCourseCode: inspected.printedCourseCode || item.prev.printedCourseCode || ''
                            };
                            continue;
                        }
                    }
                }
            }

            if (opts.retryFailed && item.prev?.status === 'ready') {
                results[index] = { item, status: 'skipped_ready', prev: item.prev };
                continue;
            }

            const dl = await downloadDrivePdf(item.driveId);
            if (!dl.ok) {
                results[index] = {
                    item,
                    status: 'failed',
                    reason: dl.reason,
                    error: dl.error
                };
                continue;
            }

            try {
                const inspected = await inspectPdf(pdfjs, dl.buffer);
                if (!inspected.valid) {
                    results[index] = {
                        item,
                        status: 'failed',
                        reason: 'corrupt_pdf_parse',
                        error: inspected.error
                    };
                    continue;
                }

                const sha256 = crypto.createHash('sha256').update(dl.buffer).digest('hex');
                results[index] = {
                    item,
                    status: 'downloaded',
                    buffer: dl.buffer,
                    sha256,
                    sizeBytes: dl.buffer.length,
                    pageCount: inspected.pageCount,
                    printedCourseCode: inspected.printedCourseCode || ''
                };
                console.log(`[OK ${index + 1}/${prepared.length}] ${item.title} -> ${inspected.pageCount}p, ${Math.round(dl.buffer.length / 1024)} KB${inspected.printedCourseCode ? `, code=${inspected.printedCourseCode}` : ''}`);
            } catch (err) {
                results[index] = {
                    item,
                    status: 'failed',
                    reason: 'corrupt_pdf_parse',
                    error: err.message || String(err)
                };
            }
        }
    }

    await Promise.all(Array.from({ length: opts.concurrency }, () => worker()));

    // Pass 2: Propagate verified course codes within each subject & place deduplicated files under /papers
    const subjectCourseCodeMap = new Map(Object.entries(KNOWN_HTML_CODES));
    for (const r of results) {
        if (r && r.printedCourseCode && !subjectCourseCodeMap.has(r.item.subject)) {
            subjectCourseCodeMap.set(r.item.subject, r.printedCourseCode);
        }
    }

    const hashToLocalPath = new Map();
    const usedRelPaths = new Set();
    const manifestPapers = [];
    const failures = [];
    let downloadedCount = 0;
    let existingCount = 0;
    let duplicateContentCount = 0;

    for (const r of results) {
        const { item } = r;
        const resolvedCourseCode = r.printedCourseCode
            || subjectCourseCodeMap.get(item.subject)
            || buildFallbackCourseCode(item.subject, item.semester);

        if (r.status === 'failed') {
            console.warn(`[FAIL] ${item.title} (${item.driveId}): ${r.reason} -> ${r.error}`);
            failures.push({
                id: item.id,
                title: item.title,
                driveId: item.driveId,
                sourceUrl: item.sourceUrl,
                reason: r.reason,
                error: r.error
            });
            manifestPapers.push({
                id: item.id,
                driveId: item.driveId,
                courseCode: resolvedCourseCode,
                printedCourseCode: '',
                subject: item.subject,
                displaySubject: item.displaySubject,
                semester: item.semester,
                semesters: item.semesters,
                type: item.rawType,
                examType: item.examType,
                year: item.year,
                paperTitle: item.paperTitle,
                title: item.title,
                setVariant: item.setVariant,
                localPath: '',
                sourceUrl: item.sourceUrl,
                sha256: null,
                fileSizeBytes: null,
                pageCount: null,
                status: 'failed',
                failureReason: r.reason,
                failureError: r.error
            });
            continue;
        }

        if (r.status === 'downloaded') downloadedCount++;
        else existingCount++;

        let webLocalPath = '';
        let duplicateOf = null;

        if (hashToLocalPath.has(r.sha256)) {
            duplicateContentCount++;
            webLocalPath = hashToLocalPath.get(r.sha256);
            duplicateOf = webLocalPath;
        } else {
            const subjectDir = sanitizeSegment(item.subject);
            const examTypeDir = sanitizeSegment(item.examType);
            const yearDir = sanitizeSegment(item.year || 'Unknown');
            const variantPart = item.setVariant ? `_${sanitizeSegment(item.setVariant)}` : '';
            let baseFilename = `${resolvedCourseCode}_${item.examCompact}_${yearDir}${variantPart}.pdf`;
            let relPath = path.posix.join('papers', resolvedCourseCode, subjectDir, examTypeDir, yearDir, baseFilename);

            let suffix = 2;
            while (usedRelPaths.has(relPath)) {
                baseFilename = `${resolvedCourseCode}_${item.examCompact}_${yearDir}${variantPart}_Set${suffix++}.pdf`;
                relPath = path.posix.join('papers', resolvedCourseCode, subjectDir, examTypeDir, yearDir, baseFilename);
            }
            usedRelPaths.add(relPath);

            const absTarget = path.join(ROOT_DIR, relPath);
            if (!opts.dryRun) {
                fs.mkdirSync(path.dirname(absTarget), { recursive: true });
                fs.writeFileSync(absTarget, r.buffer);
            }

            webLocalPath = `/${relPath}`;
            hashToLocalPath.set(r.sha256, webLocalPath);
        }

        manifestPapers.push({
            id: item.id,
            driveId: item.driveId,
            courseCode: resolvedCourseCode,
            printedCourseCode: r.printedCourseCode || '',
            subject: item.subject,
            displaySubject: item.displaySubject,
            semester: item.semester,
            semesters: item.semesters,
            type: item.rawType,
            examType: item.examType,
            year: item.year,
            paperTitle: item.paperTitle,
            title: item.title,
            setVariant: item.setVariant,
            localPath: webLocalPath,
            duplicateOf,
            sourceUrl: item.sourceUrl,
            sha256: r.sha256,
            fileSizeBytes: r.sizeBytes,
            pageCount: r.pageCount,
            status: 'ready'
        });
    }

    // Calculate real storage telemetry across unique files
    const uniqueFiles = [];
    for (const [sha, webPath] of hashToLocalPath.entries()) {
        const match = manifestPapers.find(p => p.sha256 === sha);
        if (match) {
            uniqueFiles.push({ localPath: webPath, fileSizeBytes: match.fileSizeBytes });
        }
    }
    const totalBytes = uniqueFiles.reduce((acc, f) => acc + (f.fileSizeBytes || 0), 0);
    const totalMB = Number((totalBytes / (1024 * 1024)).toFixed(2));
    const largest = uniqueFiles.sort((a, b) => b.fileSizeBytes - a.fileSizeBytes)[0] || null;
    const largestMB = largest ? Number((largest.fileSizeBytes / (1024 * 1024)).toFixed(2)) : 0;

    const deploymentNote = largestMB > 95
        ? `WARNING: Largest single file is ${largestMB} MB (exceeds 100 MB GitHub file cap; requires external object storage or Git LFS).`
        : totalMB > 450
            ? `WARNING: Total PDF size ${totalMB} MB is high for single static bundle; consider external CDN object storage.`
            : `OK: ${uniqueFiles.length} unique PDFs total ${totalMB} MB (max single file ${largestMB} MB) — fits comfortably in Git + @vercel/static edge CDN without entering serverless Lambda bundle.`;

    const generatedAt = new Date().toISOString();
    const manifest = {
        generatedAt,
        totalPapers: manifestPapers.length,
        readyPapers: manifestPapers.filter(p => p.status === 'ready').length,
        failedPapers: failures.length,
        uniqueFilesOnDisk: uniqueFiles.length,
        totalBytes,
        totalMB,
        papers: manifestPapers
    };

    const report = {
        generatedAt,
        summary: {
            totalPapers: manifestPapers.length,
            downloadedCount,
            existingCount,
            uniqueFilesOnDisk: uniqueFiles.length,
            duplicateContentCount,
            failedCount: failures.length,
            totalBytes,
            totalMB,
            largestFile: largest ? { localPath: largest.localPath, sizeMB: largestMB, fileSizeBytes: largest.fileSizeBytes } : null,
            deploymentNote
        },
        failures,
        items: manifestPapers
    };

    if (!opts.dryRun) {
        fs.writeFileSync(MANIFEST_JSON_PATH, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
        writeBrowserManifest(manifest);
        fs.writeFileSync(REPORT_JSON_PATH, JSON.stringify(report, null, 2) + '\n', 'utf8');
        fs.writeFileSync(REPORT_MD_PATH, buildMarkdownReport(report), 'utf8');
        generateSqlSeed(manifest);
        if (!process.argv.includes('--no-sync')) {
            const { syncAll } = require('./sync-pyq-references');
            syncAll(manifest);
        }
    }

    console.log('\n=== PYQ IMPORT SUMMARY ===');
    console.log(JSON.stringify(report.summary, null, 2));
}

main().catch((err) => {
    console.error('[FATAL IMPORTER ERROR]', err);
    process.exit(1);
});
