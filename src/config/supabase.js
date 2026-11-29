const { createClient } = require('@supabase/supabase-js');
const { config } = require('./env');
const logger = require('../utils/logger');

let sharedClient = null;

if (!config.supabaseUrl || !config.supabaseAnonKey) {
    logger.warn('supabase_unconfigured', {
        message: 'Missing SUPABASE_URL or SUPABASE_ANON_KEY environment variables.'
    });
    // Preserve fatal notice on stderr for local startup visibility
    console.error('[FATAL] Missing SUPABASE_URL or SUPABASE_ANON_KEY environment variables.');
} else {
    sharedClient = createClient(config.supabaseUrl, config.supabaseAnonKey, {
        auth: { persistSession: false, autoRefreshToken: false }
    });
}

function getSupabaseClient() {
    return sharedClient;
}

/**
 * Create a per-request Supabase client scoped to an authenticated user JWT
 * so PostgreSQL Row Level Security (RLS) evaluates against the real caller.
 */
function createUserSupabaseClient(accessToken) {
    if (!config.supabaseUrl || !config.supabaseAnonKey) return null;
    if (!accessToken) return sharedClient;
    return createClient(config.supabaseUrl, config.supabaseAnonKey, {
        auth: { persistSession: false, autoRefreshToken: false },
        global: {
            headers: {
                Authorization: `Bearer ${accessToken}`
            }
        }
    });
}

module.exports = {
    getSupabaseClient,
    createUserSupabaseClient,
    isSupabaseConfigured: () => Boolean(sharedClient)
};
