const express = require('express');
const { config } = require('../src/config/env');
const { requestContext, securityHeaders, corsAndCsrfGuard } = require('../src/middleware/security');
const { malformedJsonHandler, notFoundHandler, globalErrorHandler } = require('../src/middleware/errorHandler');
const apiRoutes = require('../src/routes/apiRoutes');
const pageRoutes = require('../src/routes/pageRoutes');
const logger = require('../src/utils/logger');

const app = express();

// Trust Vercel / reverse-proxy headers (X-Forwarded-For, X-Forwarded-Proto)
app.set('trust proxy', 1);
app.disable('x-powered-by');

// 1. Core Security, Tracing & CORS/CSRF Protection
app.use(requestContext);
app.use(securityHeaders);
app.use(corsAndCsrfGuard);

// 2. Bounded Body Parsing + Clean Malformed JSON Handling
app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: true, limit: '100kb' }));
app.use(malformedJsonHandler);

// 3. Modular API & Page Routes
app.use('/api', apiRoutes);
app.use('/', pageRoutes);

// 4. Static Assets (Vercel / Local Parity)
app.use(express.static(config.rootDir, {
    index: false,
    dotfiles: 'deny',
    maxAge: '1d'
}));

// 5. Centralized 404 & Error Handling
app.use(notFoundHandler);
app.use(globalErrorHandler);

if (require.main === module) {
    app.listen(config.port, () => {
        logger.info('server_started', {
            port: config.port,
            nodeEnv: config.nodeEnv,
            supabaseConfigured: Boolean(config.supabaseUrl && config.supabaseAnonKey)
        });
        console.log(`\n=========================================`);
        console.log(`🚀 BU Resource Hub Server is running!`);
        console.log(`👉 http://localhost:${config.port}`);
        console.log(`   Supabase: ${(config.supabaseUrl && config.supabaseAnonKey) ? '✅ Connected' : '⚠️  NOT CONFIGURED'}`);
        console.log(`=========================================\n`);
    });
}

module.exports = app;
