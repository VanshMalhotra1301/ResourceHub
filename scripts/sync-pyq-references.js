#!/usr/bin/env node
/**
 * Synchronize site HTML pages, Chatbot KB JSON/JS, and script includes
 * with the centralized PYQ local paper manifest (data/pyq-manifest.json).
 * Idempotent: safe to run repeatedly without duplicating attributes or scripts.
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const MANIFEST_JSON_PATH = path.join(ROOT_DIR, 'data', 'pyq-manifest.json');
const CHATBOT_KB_PATH = path.join(ROOT_DIR, 'js', 'chatbot-kb.js');
const CHATBOT_DATA_PATH = path.join(ROOT_DIR, 'js', 'chatbot-data.json');

const ALL_SITE_HTML_FILES = [
    'index.html',
    'pages/library.html',
    'pages/courses.html',
    'pages/tools.html',
    'pages/planner.html',
    'pages/dsa-academy.html',
    'pages/semesters/sem1.html',
    'pages/semesters/sem2.html',
    'pages/semesters/sem3.html',
    'pages/semesters/sem4.html',
    'pages/semesters/sem5.html'
];

function buildResolver(manifest) {
    const byId = new Map();
    const byDriveId = new Map();
    const byLocalPath = new Map();

    for (const p of manifest.papers || []) {
        byId.set(p.id, p);
        if (p.driveId) byDriveId.set(p.driveId, p);
        if (p.localPath) byLocalPath.set(p.localPath, p);
    }

    return function resolvePaper(ref) {
        if (!ref) return null;
        if (byId.has(ref)) return byId.get(ref);
        if (byDriveId.has(ref)) return byDriveId.get(ref);
        const clean = String(ref).split('?')[0].split('#')[0];
        if (byLocalPath.has(clean)) return byLocalPath.get(clean);
        const m = String(ref).match(/\/d\/([a-zA-Z0-9_-]+)|[?&]id=([a-zA-Z0-9_-]+)/);
        if (m) {
            const dId = m[1] || m[2];
            if (byDriveId.has(dId)) return byDriveId.get(dId);
        }
        return null;
    };
}

function syncChatbotKnowledgeBase(manifest, resolvePaper) {
    delete require.cache[require.resolve(CHATBOT_KB_PATH)];
    const kb = require(CHATBOT_KB_PATH);

    let libraryUpdated = 0;
    kb.library = (kb.library || []).map((entry) => {
        const match = resolvePaper(entry.id || entry.driveId || entry.url);
        if (!match) return entry;
        libraryUpdated++;
        return {
            ...entry,
            id: match.id,
            driveId: match.driveId,
            courseCode: match.courseCode,
            subject: match.subject,
            displaySubject: match.displaySubject,
            examType: match.examType,
            localPath: match.localPath,
            sourceUrl: match.sourceUrl,
            pageCount: match.pageCount,
            fileSizeBytes: match.fileSizeBytes,
            sha256: match.sha256,
            status: match.status,
            url: (match.status === 'ready' && match.localPath) ? match.localPath : match.sourceUrl
        };
    });

    let semPaperUpdated = 0;
    if (kb.semesters && typeof kb.semesters === 'object') {
        for (const semKey of Object.keys(kb.semesters)) {
            const list = kb.semesters[semKey];
            if (!Array.isArray(list)) continue;
            for (const subj of list) {
                if (!Array.isArray(subj.papers)) continue;
                subj.papers = subj.papers.map((p) => {
                    const match = resolvePaper(p.id || p.driveId || p.url);
                    if (!match) return p;
                    semPaperUpdated++;
                    return {
                        ...p,
                        id: match.id,
                        driveId: match.driveId,
                        courseCode: match.courseCode,
                        localPath: match.localPath,
                        sourceUrl: match.sourceUrl,
                        pageCount: match.pageCount,
                        url: (match.status === 'ready' && match.localPath) ? match.localPath : match.sourceUrl
                    };
                });
            }
        }
    }

    if (Array.isArray(kb.faq)) {
        for (const item of kb.faq) {
            if (typeof item.answer === 'string' && item.answer.includes('powered by Google Drive')) {
                item.answer = item.answer.replace(
                    'Every question paper has a direct 1-click preview link powered by Google Drive.',
                    'Every question paper has an instant 1-click built-in PDF preview and direct download.'
                );
            }
        }
    }

    const jsonString = JSON.stringify(kb, null, 2);
    fs.writeFileSync(CHATBOT_DATA_PATH, jsonString + '\n', 'utf8');

    const kbJsContent = [
        '/**',
        ' * Skills Seekers Knowledge Base',
        ' * Synchronized with centralized local PYQ manifest (data/pyq-manifest.json)',
        ' */',
        '(function() {',
        `    const KB = ${jsonString};`,
        '',
        '    if (typeof module !== \'undefined\' && module.exports) {',
        '        module.exports = KB;',
        '    }',
        '    if (typeof window !== \'undefined\') {',
        '        window.CHATBOT_KB = KB;',
        '    }',
        '})();',
        ''
    ].join('\n');
    fs.writeFileSync(CHATBOT_KB_PATH, kbJsContent, 'utf8');

    return { libraryUpdated, semPaperUpdated };
}

function syncHtmlPages(manifest, resolvePaper) {
    const stats = [];

    for (const relPath of ALL_SITE_HTML_FILES) {
        const absPath = path.join(ROOT_DIR, relPath);
        if (!fs.existsSync(absPath)) continue;

        let html = fs.readFileSync(absPath, 'utf8');
        const eol = html.includes('\r\n') ? '\r\n' : '\n';
        let replacedLinks = 0;

        // Replace Google Drive PYQ hrefs with local manifest paths + stable data attributes
        html = html.replace(/href="(https:\/\/drive\.google\.com\/file\/d\/([^/"?#]+)\/[^"]*)"/g, (full, url, driveId) => {
            const match = resolvePaper(driveId || url);
            if (!match || match.status !== 'ready' || !match.localPath) return full;
            replacedLinks++;
            return `href="${match.localPath}" data-paper-id="${match.id}" data-drive-id="${match.driveId}"`;
        });

        // Also update any already-migrated links whose localPath or paperId changed on re-import
        html = html.replace(/href="(\/papers\/[^"]+\.pdf)"(?:\s+data-paper-id="([^"]*)")?(?:\s+data-drive-id="([^"]*)")?/g, (full, oldLocal, pId, dId) => {
            const match = resolvePaper(pId || dId || oldLocal);
            if (!match || match.status !== 'ready' || !match.localPath) return full;
            return `href="${match.localPath}" data-paper-id="${match.id}" data-drive-id="${match.driveId}"`;
        });

        // Ensure fallback wording on static modal shell is updated cleanly
        html = html.replace('title="Open in Drive"', 'title="Open in New Tab"');
        html = html.replace('<span>Open in Drive</span>', '<span>New Tab</span>');

        // Ensure centralized /js/pyq-manifest.js and /js/drive-preview.js load before tools/chatbot cleanly
        if (!html.includes('/js/pyq-manifest.js')) {
            html = html.replace(
                /(\s*)<script src="\/js\/tools\.js"><\/script>/,
                `$1<script src="/js/pyq-manifest.js"></script>$1<script src="/js/tools.js"></script>`
            );
        }
        if (!html.includes('/js/drive-preview.js')) {
            html = html.replace(
                /(\s*)<script src="\/js\/tools\.js"><\/script>/,
                `$1<script src="/js/tools.js"></script>$1<script src="/js/drive-preview.js"></script>`
            );
        }

        html = html.replace(/\r?\n/g, eol);
        fs.writeFileSync(absPath, html, 'utf8');
        stats.push({ file: relPath, replacedLinks });
    }

    return stats;
}

function syncAll(manifestInput = null) {
    const manifest = manifestInput || JSON.parse(fs.readFileSync(MANIFEST_JSON_PATH, 'utf8'));
    const resolvePaper = buildResolver(manifest);
    const kbStats = syncChatbotKnowledgeBase(manifest, resolvePaper);
    const htmlStats = syncHtmlPages(manifest, resolvePaper);
    return { kbStats, htmlStats };
}

if (require.main === module) {
    const res = syncAll();
    console.log('PYQ_SYNC_COMPLETE:', JSON.stringify(res, null, 2));
}

module.exports = { syncAll };
