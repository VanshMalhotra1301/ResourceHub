const { getSupabaseClient } = require('../config/supabase');
const { isChatReady } = require('../services/chatService');

async function getHealth(req, res) {
    const supabase = getSupabaseClient();
    const baseMeta = {
        chatbot: isChatReady() ? 'ready' : 'unavailable',
        timestamp: new Date().toISOString()
    };

    if (!supabase) {
        return res.status(503).json({
            status: 'unconfigured',
            message: 'Supabase credentials not set',
            ...baseMeta
        });
    }

    try {
        const { error } = await supabase.from('users_realtime').select('id').limit(1);
        if (error) {
            return res.status(500).json({
                status: 'degraded',
                database: error.message,
                ...baseMeta
            });
        }
        return res.json({
            status: 'healthy',
            database: 'connected',
            ...baseMeta
        });
    } catch (e) {
        return res.status(500).json({
            status: 'unhealthy',
            error: 'Health check failed.',
            ...baseMeta
        });
    }
}

module.exports = {
    getHealth
};
