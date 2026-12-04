const dsaService = require('../services/dsaService');

async function getOverview(req, res, next) {
    try {
        const result = await dsaService.getOverview({
            userId: req.user?.id || null,
            accessToken: req.accessToken || null,
            trackSlug: req.query?.track || '',
            phase: req.query?.phase ?? '',
            difficulty: req.query?.difficulty || '',
            q: req.query?.q || '',
            statusFilter: req.query?.status || '',
            bookmarkedOnly: req.query?.bookmarked === 'true' || req.query?.bookmarked === '1'
        });
        return res.json(result);
    } catch (err) {
        return next(err);
    }
}

async function getTopicDetail(req, res, next) {
    try {
        const result = await dsaService.getTopicDetail({
            slug: req.params.slug,
            userId: req.user?.id || null,
            accessToken: req.accessToken || null
        });
        return res.json(result);
    } catch (err) {
        return next(err);
    }
}

async function getProblemDetail(req, res, next) {
    try {
        const result = await dsaService.getProblemDetail({
            slug: req.params.slug,
            userId: req.user?.id || null,
            accessToken: req.accessToken || null
        });
        return res.json(result);
    } catch (err) {
        return next(err);
    }
}

async function getRecommendations(req, res, next) {
    try {
        const result = await dsaService.getRecommendations({
            userId: req.user.id,
            accessToken: req.accessToken
        });
        return res.json(result);
    } catch (err) {
        return next(err);
    }
}

async function updateTopicProgress(req, res, next) {
    try {
        const result = await dsaService.updateTopicProgress({
            userId: req.user.id,
            accessToken: req.accessToken,
            slug: req.params.slug,
            payload: req.body
        });
        return res.json(result);
    } catch (err) {
        return next(err);
    }
}

async function updateProblemProgress(req, res, next) {
    try {
        const result = await dsaService.updateProblemProgress({
            userId: req.user.id,
            accessToken: req.accessToken,
            slug: req.params.slug,
            payload: req.body
        });
        return res.json(result);
    } catch (err) {
        return next(err);
    }
}

async function updatePreferences(req, res, next) {
    try {
        const result = await dsaService.updatePreferences({
            userId: req.user.id,
            accessToken: req.accessToken,
            payload: req.body
        });
        return res.json(result);
    } catch (err) {
        return next(err);
    }
}

module.exports = {
    getOverview,
    getTopicDetail,
    getProblemDetail,
    getRecommendations,
    updateTopicProgress,
    updateProblemProgress,
    updatePreferences
};
