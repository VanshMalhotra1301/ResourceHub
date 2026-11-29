const { AppError } = require('../utils/errors');
const { config } = require('../config/env');
const logger = require('../utils/logger');

function malformedJsonHandler(err, req, res, next) {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({
            success: false,
            error: 'Invalid JSON request payload.'
        });
    }
    next(err);
}

function notFoundHandler(req, res) {
    if (/\.(css|js|png|jpg|jpeg|gif|svg|ico|woff|woff2|ttf|eot|webp|avif|json)$/i.test(req.path)) {
        return res.status(404).type('text/plain').send('Asset not found');
    }
    if (req.path.startsWith('/api')) {
        return res.status(404).json({
            success: false,
            error: 'API endpoint not found.'
        });
    }
    if (req.accepts('html')) {
        return res.redirect('/login');
    }
    return res.status(404).json({ error: 'Not found' });
}

function globalErrorHandler(err, req, res, _next) {
    const isOperational = err instanceof AppError || Boolean(err.isOperational);
    const statusCode = err.statusCode || 500;

    if (!isOperational || statusCode >= 500) {
        logger.error('unhandled_error', {
            requestId: req.requestId || 'no-id',
            path: req.path,
            method: req.method,
            statusCode,
            message: err.message
        });
    }

    if (res.headersSent) {
        return;
    }

    const message = isOperational
        ? err.message
        : (config.isProduction ? 'Internal server error.' : (err.message || 'Internal server error.'));

    return res.status(statusCode).json({
        success: false,
        error: message,
        ...(err.code ? { code: err.code } : {}),
        ...(req.requestId ? { requestId: req.requestId } : {})
    });
}

module.exports = {
    malformedJsonHandler,
    notFoundHandler,
    globalErrorHandler
};
