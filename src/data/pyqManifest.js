const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..', '..');
const MANIFEST_PATH = path.join(ROOT_DIR, 'data', 'pyq-manifest.json');

let cachedManifest = null;
let byId = new Map();
let byDriveId = new Map();
let byLocalPath = new Map();

function loadManifest(forceReload = false) {
    if (cachedManifest && !forceReload) return cachedManifest;

    if (!fs.existsSync(MANIFEST_PATH)) {
        cachedManifest = { generatedAt: null, totalPapers: 0, papers: [] };
        byId = new Map();
        byDriveId = new Map();
        byLocalPath = new Map();
        return cachedManifest;
    }

    const parsed = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
    cachedManifest = parsed;
    byId = new Map();
    byDriveId = new Map();
    byLocalPath = new Map();

    for (const paper of parsed.papers || []) {
        byId.set(paper.id, paper);
        if (paper.driveId) byDriveId.set(paper.driveId, paper);
        if (paper.localPath) byLocalPath.set(paper.localPath, paper);
    }

    return cachedManifest;
}

function getAllPapers() {
    return loadManifest().papers || [];
}

function getPaperById(id) {
    loadManifest();
    return byId.get(id) || null;
}

function getPaperByDriveId(driveId) {
    loadManifest();
    return byDriveId.get(driveId) || null;
}

function getPaperByRef(ref) {
    loadManifest();
    if (!ref) return null;
    if (byId.has(ref)) return byId.get(ref);
    if (byDriveId.has(ref)) return byDriveId.get(ref);
    const cleanPath = String(ref).split('?')[0].split('#')[0];
    if (byLocalPath.has(cleanPath)) return byLocalPath.get(cleanPath);
    const m = String(ref).match(/\/d\/([a-zA-Z0-9_-]+)|[?&]id=([a-zA-Z0-9_-]+)/);
    if (m) {
        const dId = m[1] || m[2];
        if (byDriveId.has(dId)) return byDriveId.get(dId);
    }
    return null;
}

function resolvePaperAbsolutePath(paper) {
    if (!paper || !paper.localPath) return null;
    const rel = String(paper.localPath).replace(/^\/+/, '');
    const papersRoot = path.resolve(ROOT_DIR, 'papers');
    const resolved = path.resolve(ROOT_DIR, rel);
    if (!resolved.startsWith(papersRoot + path.sep)) {
        return null;
    }
    return resolved;
}

module.exports = {
    loadManifest,
    getAllPapers,
    getPaperById,
    getPaperByDriveId,
    getPaperByRef,
    resolvePaperAbsolutePath
};
