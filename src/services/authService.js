const { getSupabaseClient, createUserSupabaseClient } = require('../config/supabase');
const { ValidationError, AuthenticationError, ServiceUnavailableError } = require('../utils/errors');
const { isValidEmail, normalizeEmail, sanitizeString } = require('../utils/validators');
const logger = require('../utils/logger');

function assertSupabase() {
    const client = getSupabaseClient();
    if (!client) throw new ServiceUnavailableError();
    return client;
}

async function signup({ name, email, password, requestId }) {
    const supabase = assertSupabase();
    const cleanName = sanitizeString(name, 100);
    const cleanEmail = normalizeEmail(email);

    if (!cleanName || !cleanEmail || !password) {
        throw new ValidationError('All fields are required.');
    }
    if (!isValidEmail(cleanEmail)) {
        throw new ValidationError('Please enter a valid email address.');
    }
    if (typeof password !== 'string' || password.length < 6) {
        throw new ValidationError('Password must be at least 6 characters.');
    }
    if (password.length > 128) {
        throw new ValidationError('Password must not exceed 128 characters.');
    }

    const { data, error } = await supabase.auth.signUp({
        email: cleanEmail,
        password,
        options: { data: { full_name: cleanName } }
    });

    if (error) {
        logger.warn('signup_failed', { requestId, email: cleanEmail, reason: error.message });
        throw new ValidationError(error.message);
    }

    // Reconcile into public.users_realtime (non-destructive idempotent upsert)
    if (data?.user?.id) {
        const dbClient = data.session?.access_token
            ? createUserSupabaseClient(data.session.access_token)
            : supabase;
        const { error: upsertErr } = await dbClient.from('users_realtime').upsert([{
            id: data.user.id,
            email: data.user.email,
            full_name: cleanName,
            created_at: new Date().toISOString()
        }], { onConflict: 'id' });

        if (upsertErr) {
            logger.warn('users_realtime_upsert_notice', { requestId, reason: upsertErr.message });
        }
    }

    const hasSession = Boolean(data?.session);
    logger.info('signup_success', { requestId, email: cleanEmail, hasSession });

    return {
        success: true,
        user: {
            id: data.user?.id,
            email: data.user?.email,
            name: cleanName
        },
        session: hasSession ? {
            access_token: data.session.access_token,
            refresh_token: data.session.refresh_token
        } : null,
        requiresEmailConfirmation: !hasSession
    };
}

async function login({ email, password, requestId }) {
    const supabase = assertSupabase();
    const cleanEmail = normalizeEmail(email);

    if (!cleanEmail || !password || typeof password !== 'string') {
        throw new ValidationError('Email and password are required.');
    }
    if (!isValidEmail(cleanEmail)) {
        throw new ValidationError('Please enter a valid email address.');
    }

    const { data, error } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password
    });

    if (error) {
        logger.warn('login_failed', { requestId, email: cleanEmail, reason: error.message });
        throw new AuthenticationError(error.message);
    }

    if (!data?.session || !data?.user) {
        throw new AuthenticationError('Authentication failed. Please check credentials.');
    }

    let userName = data.user.user_metadata?.full_name || data.user.user_metadata?.name;
    if (!userName) {
        try {
            const dbClient = createUserSupabaseClient(data.session.access_token);
            const { data: profile } = await dbClient
                .from('users_realtime')
                .select('full_name')
                .eq('id', data.user.id)
                .maybeSingle();
            if (profile?.full_name) {
                userName = profile.full_name;
            }
        } catch (e) { /* non-fatal */ }
    }
    if (!userName) {
        userName = data.user.email.split('@')[0];
    }

    logger.info('login_success', { requestId, email: cleanEmail, userId: data.user.id });

    return {
        success: true,
        user: {
            id: data.user.id,
            email: data.user.email,
            name: userName
        },
        session: {
            access_token: data.session.access_token,
            refresh_token: data.session.refresh_token
        }
    };
}

async function logout({ accessToken, requestId }) {
    const supabase = getSupabaseClient();
    if (supabase && accessToken) {
        try {
            const scoped = createUserSupabaseClient(accessToken);
            await scoped.auth.signOut({ scope: 'local' });
        } catch (e) {
            logger.warn('logout_revoke_notice', { requestId, reason: e.message });
        }
    }
    return { success: true };
}

async function getCurrentUser({ user, accessToken }) {
    const dbClient = createUserSupabaseClient(accessToken);
    let profile = null;
    if (dbClient) {
        const { data } = await dbClient
            .from('users_realtime')
            .select('id, email, full_name, created_at')
            .eq('id', user.id)
            .maybeSingle();
        profile = data;
    }

    const name = profile?.full_name ||
        user.user_metadata?.full_name ||
        user.user_metadata?.name ||
        user.email?.split('@')[0] ||
        'Student';

    return {
        success: true,
        user: {
            id: user.id,
            email: user.email,
            name,
            created_at: profile?.created_at || user.created_at || null
        }
    };
}

async function refreshSession({ refreshToken }) {
    const supabase = assertSupabase();
    if (!refreshToken || typeof refreshToken !== 'string') {
        throw new ValidationError('Refresh token is required.');
    }

    const { data, error } = await supabase.auth.refreshSession({ refresh_token: refreshToken });
    if (error || !data?.session) {
        throw new AuthenticationError('Session refresh failed. Please log in again.');
    }

    return {
        success: true,
        session: {
            access_token: data.session.access_token,
            refresh_token: data.session.refresh_token
        }
    };
}

async function requestPasswordReset({ email, redirectTo, requestId }) {
    const supabase = assertSupabase();
    const cleanEmail = normalizeEmail(email);

    if (!cleanEmail || !isValidEmail(cleanEmail)) {
        throw new ValidationError('Please enter a valid email address.');
    }

    try {
        await supabase.auth.resetPasswordForEmail(
            cleanEmail,
            redirectTo ? { redirectTo } : undefined
        );
    } catch (e) {
        logger.warn('password_reset_notice', { requestId, reason: e.message });
    }

    // Never reveal whether an email exists in the system
    return {
        success: true,
        message: 'If an account exists for that email, password reset instructions have been sent.'
    };
}

module.exports = {
    signup,
    login,
    logout,
    getCurrentUser,
    refreshSession,
    requestPasswordReset
};
