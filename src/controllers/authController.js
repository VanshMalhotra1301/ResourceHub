const authService = require('../services/authService');
const { extractBearerToken } = require('../middleware/auth');

async function signup(req, res, next) {
    try {
        const result = await authService.signup({
            name: req.body?.name,
            email: req.body?.email,
            password: req.body?.password,
            requestId: req.requestId
        });
        return res.json(result);
    } catch (err) {
        return next(err);
    }
}

async function login(req, res, next) {
    try {
        const result = await authService.login({
            email: req.body?.email,
            password: req.body?.password,
            requestId: req.requestId
        });
        return res.json(result);
    } catch (err) {
        return next(err);
    }
}

async function logout(req, res, next) {
    try {
        const accessToken = extractBearerToken(req);
        const result = await authService.logout({
            accessToken,
            requestId: req.requestId
        });
        return res.json(result);
    } catch (err) {
        return next(err);
    }
}

async function me(req, res, next) {
    try {
        const result = await authService.getCurrentUser({
            user: req.user,
            accessToken: req.accessToken
        });
        return res.json(result);
    } catch (err) {
        return next(err);
    }
}

async function refresh(req, res, next) {
    try {
        const result = await authService.refreshSession({
            refreshToken: req.body?.refresh_token
        });
        return res.json(result);
    } catch (err) {
        return next(err);
    }
}

async function forgotPassword(req, res, next) {
    try {
        const result = await authService.requestPasswordReset({
            email: req.body?.email,
            redirectTo: req.body?.redirectTo,
            requestId: req.requestId
        });
        return res.json(result);
    } catch (err) {
        return next(err);
    }
}

module.exports = {
    signup,
    login,
    logout,
    me,
    refresh,
    forgotPassword
};
