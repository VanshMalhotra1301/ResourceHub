const telemetryService = require('../services/telemetryService');
const { validatePagination } = require('../utils/validators');

async function track(req, res, next) {
    try {
        const result = await telemetryService.trackEvent({
            userId: req.body?.user_id,
            featureName: req.body?.feature_name,
            action: req.body?.action,
            authenticatedUser: req.user || null,
            accessToken: req.accessToken || '',
            requestId: req.requestId
        });
        return res.json(result);
    } catch (err) {
        return next(err);
    }
}

async function getActivity(req, res, next) {
    try {
        const { page, limit, offset } = validatePagination(req.query, { page: 1, limit: 20, maxLimit: 100 });
        const result = await telemetryService.getUserActivity({
            userId: req.user.id,
            accessToken: req.accessToken,
            page,
            limit,
            offset,
            featureName: req.query?.feature || '',
            sortOrder: req.query?.sort === 'asc' ? 'asc' : 'desc'
        });
        return res.json(result);
    } catch (err) {
        return next(err);
    }
}

module.exports = {
    track,
    getActivity
};
