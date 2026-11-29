const crypto = require('crypto');
const { config } = require('../config/env');
const logger = require('../utils/logger');

function isOriginAllowed(origin, host) {
    if (!origin) return false;
    const normalizedHost = host ? host.toLowerCase() : '';
    const originHost = origin.replace(/^https?:\/\//i, '').toLowerCase();

    if (config.allowedOrigins.includes(origin)) return true;
    if (normalizedHost && originHost === normalizedHost) return true;
    if (originHost.endsWith('.vercel.app')) return true;
    if (originHost.startsWith('localhost') || originHost.startsWith('127.0.0.1')) return true;
    return false;
}

function requestContext(req, res, next) {
    const startTime = Date.now();
    req.requestId = crypto.randomBytes(8).toString('hex');
    res.setHeader('X-Request-Id', req.requestId);

    if (req.path.startsWith('/api')) {
        res.on('finish', () => {
            logger.info('http_request', {
                requestId: req.requestId,
                method: req.method,
                path: req.path,
                statusCode: res.statusCode,
                durationMs: Date.now() - startTime
            });
        });
    }
    next();
}

function securityHeaders(req, res, next) {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('X-XSS-Protection', '1; mode=block');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    res.setHeader('X-DNS-Prefetch-Control', 'off');
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');

    if (config.isProduction || req.secure || req.headers['x-forwarded-proto'] === 'https') {
        res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }
    next();
}

function corsAndCsrfGuard(req, res, next) {
    const origin = req.headers.origin;
    const host = req.headers.host;

    if (origin) {
        if (isOriginAllowed(origin, host)) {
            res.setHeader('Access-Control-Allow-Origin', origin);
            res.setHeader('Access-Control-Allow-Credentials', 'true');
            res.setHeader('Vary', 'Origin');
        } else if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method) && req.path.startsWith('/api')) {
            logger.warn('csrf_blocked_origin', {
                requestId: req.requestId,
                origin,
                path: req.path
            });
            return res.status(403).json({
                success: false,
                error: 'Cross-origin request blocked by security policy.'
            });
        }
    }

    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

    if (req.method === 'OPTIONS') {
        return res.sendStatus(204);
    }
    next();
}

/**
 * Serverless-safe rate limiter using lazy TTL eviction (no background timers).
 */
function createRateLimiter({ windowMs, max, keyPrefix = 'rl' }) {
    const store = new Map();
    const MAX_ENTRIES = 5000;

    return function rateLimitMiddleware(req, res, next) {
        const ip = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.ip || 'unknown';
        const key = `${keyPrefix}:${ip}`;
        const now = Date.now();

        // Lazy eviction when map exceeds cap
        if (store.size >= MAX_ENTRIES) {
            for (const [k, v] of store) {
                if (now - v.windowStart > windowMs) {
                    store.delete(k);
                }
            }
            if (store.size >= MAX_ENTRIES) {
                const firstKey = store.keys().next().value;
                store.delete(firstKey);
            }
        }

        let entry = store.get(key);
        if (!entry || (now - entry.windowStart) > windowMs) {
            entry = { windowStart: now, count: 0 };
            store.set(key, entry);
        }

        entry.count++;
        const remaining = Math.max(0, max - entry.count);
        const resetSec = Math.ceil((entry.windowStart + windowMs) / 1000);

        res.setHeader('X-RateLimit-Limit', String(max));
        res.setHeader('X-RateLimit-Remaining', String(remaining));
        res.setHeader('X-RateLimit-Reset', String(resetSec));

        if (entry.count > max) {
            logger.warn('rate_limit_exceeded', {
                requestId: req.requestId,
                keyPrefix,
                ip,
                path: req.path
            });
            return res.status(429).json({
                success: false,
                error: 'Too many requests. Please try again later.'
            });
        }

        next();
    };
}

module.exports = {
    requestContext,
    securityHeaders,
    corsAndCsrfGuard,
    createRateLimiter
};
