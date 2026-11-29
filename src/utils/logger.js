const SENSITIVE_KEYS = new Set([
    'password', 'token', 'access_token', 'refresh_token', 'authorization',
    'secret', 'supabase_anon_key', 'database_url', 'cookie'
]);

function redact(value, depth = 0) {
    if (depth > 4 || value === null || value === undefined) return value;
    if (typeof value !== 'object') return value;
    if (Array.isArray(value)) return value.slice(0, 20).map(item => redact(item, depth + 1));

    const clean = {};
    for (const [k, v] of Object.entries(value)) {
        if (SENSITIVE_KEYS.has(k.toLowerCase())) {
            clean[k] = '[REDACTED]';
        } else {
            clean[k] = redact(v, depth + 1);
        }
    }
    return clean;
}

function writeLog(level, event, meta = {}) {
    const entry = {
        timestamp: new Date().toISOString(),
        level,
        event,
        ...redact(meta)
    };
    const line = JSON.stringify(entry);
    if (level === 'error') {
        console.error(line);
    } else if (level === 'warn') {
        console.warn(line);
    } else {
        console.log(line);
    }
}

module.exports = {
    info: (event, meta) => writeLog('info', event, meta),
    warn: (event, meta) => writeLog('warn', event, meta),
    error: (event, meta) => writeLog('error', event, meta)
};
