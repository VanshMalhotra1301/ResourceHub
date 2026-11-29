const chatService = require('../services/chatService');
const { ValidationError } = require('../utils/errors');
const { sanitizeString } = require('../utils/validators');

function chat(req, res, next) {
    try {
        const message = sanitizeString(req.body?.message, 500);
        if (!message) {
            throw new ValidationError('Query message is required.');
        }

        const sessionId = sanitizeString(req.body?.sessionId, 100);
        const resetContext = Boolean(req.body?.resetContext);
        const result = chatService.processMessage({ message, sessionId, resetContext });
        return res.json(result);
    } catch (err) {
        return next(err);
    }
}

module.exports = {
    chat
};
