const ChatbotNLP = require('../../js/chatbot-nlp');
const ChatbotKB = require('../../js/chatbot-kb');
const { config } = require('../config/env');
const { ServiceUnavailableError } = require('../utils/errors');
const logger = require('../utils/logger');

let engine = null;
try {
    engine = new ChatbotNLP(ChatbotKB);
    engine.initialize();
} catch (e) {
    logger.error('chatbot_nlp_init_error', { message: e.message });
}

const chatSessions = new Map();

function getOrCreateChatContext(sessionId, reset = false) {
    if (!engine) return null;
    if (!sessionId) {
        return engine.createEmptyContext();
    }

    const now = Date.now();
    if (reset || !chatSessions.has(sessionId)) {
        if (chatSessions.size >= config.maxChatSessions) {
            for (const [k, v] of chatSessions) {
                if (now - v.updatedAt > config.chatSessionTtlMs) {
                    chatSessions.delete(k);
                }
            }
            if (chatSessions.size >= config.maxChatSessions) {
                const oldestKey = chatSessions.keys().next().value;
                chatSessions.delete(oldestKey);
            }
        }
        const fresh = { context: engine.createEmptyContext(), updatedAt: now };
        chatSessions.set(sessionId, fresh);
        return fresh.context;
    }

    const entry = chatSessions.get(sessionId);
    if (now - entry.updatedAt > config.chatSessionTtlMs) {
        entry.context = engine.createEmptyContext();
    }
    entry.updatedAt = now;
    return entry.context;
}

function processMessage({ message, sessionId = '', resetContext = false }) {
    if (!engine) {
        throw new ServiceUnavailableError('Chatbot NLP engine unavailable.');
    }
    const ctx = getOrCreateChatContext(sessionId, resetContext);
    const response = engine.processQuery(message, { context: ctx });
    return {
        success: true,
        response,
        sessionId: sessionId || null
    };
}

module.exports = {
    processMessage,
    isChatReady: () => Boolean(engine)
};
