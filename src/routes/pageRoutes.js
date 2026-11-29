const express = require('express');
const path = require('path');
const { config, PAGE_ROUTES } = require('../config/env');

const router = express.Router();
const ALLOWED_EXTENSIONS = new Set(['.html', '.htm']);

function serveSafeFile(baseDir) {
    return (req, res) => {
        const requestedFile = req.params.file;
        if (!requestedFile || requestedFile.includes('..') || requestedFile.includes('\0')) {
            return res.status(400).type('text/plain').send('Invalid file path');
        }

        const ext = path.extname(requestedFile).toLowerCase();
        if (!ALLOWED_EXTENSIONS.has(ext)) {
            return res.status(403).type('text/plain').send('File type not allowed');
        }

        const resolvedBase = path.resolve(baseDir);
        const resolvedPath = path.resolve(baseDir, requestedFile);
        if (!resolvedPath.startsWith(resolvedBase + path.sep) && resolvedPath !== resolvedBase) {
            return res.status(403).type('text/plain').send('Access denied');
        }

        return res.sendFile(resolvedPath, (err) => {
            if (err) {
                res.status(404).type('text/plain').send('File not found');
            }
        });
    };
}

for (const [route, filePath] of Object.entries(PAGE_ROUTES)) {
    router.get(route, (req, res) => {
        res.sendFile(path.join(config.rootDir, filePath));
    });
}

router.get('/', (req, res) => res.redirect('/login'));

router.get('/dsa/:file', serveSafeFile(path.join(config.rootDir, 'pages', 'dsa')));
router.get('/dsa-:file', (req, res) => {
    serveSafeFile(path.join(config.rootDir, 'pages', 'dsa'))({ params: { file: 'dsa-' + req.params.file } }, res);
});

router.get('/os/:file', serveSafeFile(path.join(config.rootDir, 'pages', 'os')));
router.get('/os-:file', (req, res) => {
    serveSafeFile(path.join(config.rootDir, 'pages', 'os'))({ params: { file: 'os-' + req.params.file } }, res);
});

module.exports = router;
