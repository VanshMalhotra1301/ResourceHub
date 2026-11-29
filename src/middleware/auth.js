const supabaseConfig = require('../config/supabase');
const { AuthenticationError, ServiceUnavailableError } = require('../utils/errors');
const logger = require('../utils/logger');

function extractBearerToken(req) {
    const header = req.headers.authorization || '';
    if (typeof header === 'string' && header.toLowerCase().startsWith('bearer ')) {
        return header.slice(7).trim();
    }
    return '';
}

function requireSupabase(req, res, next) {
    const supabase = supabaseConfig.getSupabaseClient();
    if (!supabase) {
        return next(new ServiceUnavailableError());
    }
    req.supabase = supabase;
    next();
}

async function requireAuth(req, res, next) {
    const supabase = supabaseConfig.getSupabaseClient();
    if (!supabase) {
        return next(new ServiceUnavailableError());
    }

    const token = extractBearerToken(req);
    if (!token) {
        return next(new AuthenticationError('Missing Authorization Bearer token.'));
    }

    try {
        const { data, error } = await supabase.auth.getUser(token);
        if (error || !data?.user) {
            logger.warn('auth_token_rejected', {
                requestId: req.requestId,
                reason: error?.message || 'user_not_found'
            });
            return next(new AuthenticationError('Invalid or expired session token.'));
        }
        req.user = data.user;
        req.accessToken = token;
        next();
    } catch (err) {
        logger.warn('auth_verification_exception', {
            requestId: req.requestId,
            reason: err.message
        });
        return next(new AuthenticationError('Failed to verify session token.'));
    }
}

async function optionalAuth(req, res, next) {
    const supabase = supabaseConfig.getSupabaseClient();
    const token = extractBearerToken(req);
    if (!supabase || !token) {
        return next();
    }

    try {
        const { data, error } = await supabase.auth.getUser(token);
        if (!error && data?.user) {
            req.user = data.user;
            req.accessToken = token;
        }
    } catch (e) {
        // Ignore invalid optional token and proceed unauthenticated
    }
    next();
}

module.exports = {
    extractBearerToken,
    requireSupabase,
    requireAuth,
    optionalAuth
};
