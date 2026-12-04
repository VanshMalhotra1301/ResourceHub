const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '../..');

function parseAllowedOrigins(raw) {
    if (!raw || typeof raw !== 'string') return [];
    return raw.split(',').map(s => s.trim()).filter(Boolean);
}

const config = {
    rootDir: ROOT_DIR,
    port: parseInt(process.env.PORT, 10) || 3000,
    nodeEnv: process.env.NODE_ENV || 'development',
    isProduction: process.env.NODE_ENV === 'production' || Boolean(process.env.VERCEL),
    supabaseUrl: process.env.SUPABASE_URL || '',
    supabaseAnonKey: process.env.SUPABASE_ANON_KEY || '',
    databaseUrl: process.env.DATABASE_URL || '',
    allowedOrigins: parseAllowedOrigins(process.env.ALLOWED_ORIGINS),
    rateLimits: {
        auth: { windowMs: 15 * 60 * 1000, max: 20 },
        api: { windowMs: 60 * 1000, max: 120 },
        chat: { windowMs: 60 * 1000, max: 60 }
    },
    telemetryCooldownMs: 5000,
    chatSessionTtlMs: 30 * 60 * 1000,
    maxChatSessions: 500
};

const PAGE_ROUTES = {
    '/login': 'pages/auth/auth.html',
    '/signup': 'pages/auth/signup.html',
    '/home': 'index.html',
    '/sem1': 'pages/semesters/sem1.html',
    '/sem2': 'pages/semesters/sem2.html',
    '/sem3': 'pages/semesters/sem3.html',
    '/sem4': 'pages/semesters/sem4.html',
    '/sem5': 'pages/semesters/sem5.html',
    '/library': 'pages/library.html',
    '/courses': 'pages/courses.html',
    '/tools': 'pages/tools.html',
    '/planner': 'pages/planner.html',
    '/dsa-academy': 'pages/dsa-academy.html',
    '/dsa': 'pages/dsa/visual-dsa.html',
    '/dsa/visual-dsa.html': 'pages/dsa/visual-dsa.html',
    '/visual-dsa.html': 'pages/dsa/visual-dsa.html',
    '/os': 'pages/os/os-visual.html',
    '/os/os-visual.html': 'pages/os/os-visual.html',
    '/os-visual.html': 'pages/os/os-visual.html',
    '/test': 'pages/auth/test_auth.html'
};

module.exports = {
    config,
    PAGE_ROUTES
};
