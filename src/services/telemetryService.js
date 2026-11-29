const { getSupabaseClient, createUserSupabaseClient } = require('../config/supabase');
const { config } = require('../config/env');
const { ForbiddenError, ServiceUnavailableError } = require('../utils/errors');
const { isValidUUID, sanitizeString } = require('../utils/validators');
const logger = require('../utils/logger');

const trackThrottle = new Map();
const MAX_THROTTLE_ENTRIES = 2000;

function isThrottled(key) {
    const now = Date.now();
    const last = trackThrottle.get(key);
    if (last && now - last < config.telemetryCooldownMs) {
        return true;
    }
    trackThrottle.set(key, now);

    if (trackThrottle.size > MAX_THROTTLE_ENTRIES) {
        const cutoff = now - config.telemetryCooldownMs * 3;
        for (const [k, v] of trackThrottle) {
            if (v < cutoff) trackThrottle.delete(k);
        }
        if (trackThrottle.size > MAX_THROTTLE_ENTRIES) {
            const firstKey = trackThrottle.keys().next().value;
            trackThrottle.delete(firstKey);
        }
    }
    return false;
}

async function trackEvent({ userId, featureName, action, authenticatedUser, accessToken, requestId }) {
    const supabase = getSupabaseClient();
    if (!supabase) throw new ServiceUnavailableError();

    const cleanFeature = sanitizeString(featureName, 100);
    const cleanAction = sanitizeString(action, 200);

    if (!userId || !isValidUUID(userId)) {
        return { success: false, reason: 'invalid_user_id' };
    }
    if (!cleanFeature || !cleanAction) {
        return { success: false, reason: 'missing_fields' };
    }

    // If caller presented a verified Bearer token, enforce user identity match
    if (authenticatedUser && authenticatedUser.id !== userId) {
        logger.warn('telemetry_spoof_attempt', {
            requestId,
            tokenUserId: authenticatedUser.id,
            bodyUserId: userId
        });
        throw new ForbiddenError('Cannot record activity for another user.');
    }

    const throttleKey = `${userId}:${cleanFeature}:${cleanAction}`;
    if (isThrottled(throttleKey)) {
        return { success: true, throttled: true };
    }

    try {
        const dbClient = accessToken ? createUserSupabaseClient(accessToken) : supabase;
        const { error } = await dbClient.from('user_feature_history').insert([{
            user_id: userId,
            feature_name: cleanFeature,
            action: cleanAction
        }]);

        if (error) {
            logger.warn('track_insert_notice', { requestId, reason: error.message });
            return { success: false, reason: error.message };
        }
        return { success: true };
    } catch (e) {
        logger.warn('track_exception', { requestId, reason: e.message });
        return { success: false };
    }
}

async function getUserActivity({ userId, accessToken, page = 1, limit = 20, offset = 0, featureName = '', sortOrder = 'desc' }) {
    const dbClient = createUserSupabaseClient(accessToken);
    if (!dbClient) throw new ServiceUnavailableError();

    let query = dbClient
        .from('user_feature_history')
        .select('id, feature_name, action, created_at', { count: 'exact' })
        .eq('user_id', userId)
        .order('created_at', { ascending: sortOrder === 'asc' })
        .range(offset, offset + limit - 1);

    if (featureName) {
        query = query.eq('feature_name', sanitizeString(featureName, 100));
    }

    const { data, count, error } = await query;
    if (error) {
        throw new Error(error.message);
    }

    const total = count ?? (data ? data.length : 0);
    return {
        success: true,
        items: data || [],
        pagination: {
            page,
            limit,
            total,
            totalPages: Math.max(1, Math.ceil(total / limit))
        }
    };
}

module.exports = {
    trackEvent,
    getUserActivity
};
