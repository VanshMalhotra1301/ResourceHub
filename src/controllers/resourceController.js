const resourceService = require('../services/resourceService');
const { validatePagination } = require('../utils/validators');

function listPyqs(req, res, next) {
    try {
        const { page, limit, offset } = validatePagination(req.query, { page: 1, limit: 20, maxLimit: 100 });
        const result = resourceService.getPyqs({
            semester: req.query?.semester,
            subject: req.query?.subject,
            courseCode: req.query?.courseCode,
            type: req.query?.type,
            year: req.query?.year,
            q: req.query?.q,
            sortBy: req.query?.sortBy || 'year',
            sortOrder: req.query?.sortOrder || 'desc',
            page,
            limit,
            offset
        });
        res.setHeader('Cache-Control', 'public, max-age=300');
        return res.json(result);
    } catch (err) {
        return next(err);
    }
}

function getPyqById(req, res, next) {
    try {
        const result = resourceService.getPyqById(req.params.id);
        res.setHeader('Cache-Control', 'public, max-age=300');
        return res.json(result);
    } catch (err) {
        return next(err);
    }
}

function listCourses(req, res, next) {
    try {
        const { page, limit, offset } = validatePagination(req.query, { page: 1, limit: 20, maxLimit: 100 });
        const result = resourceService.getCourses({
            semester: req.query?.semester,
            subject: req.query?.subject,
            educator: req.query?.educator,
            maxPrice: req.query?.maxPrice,
            q: req.query?.q,
            sortBy: req.query?.sortBy || 'title',
            sortOrder: req.query?.sortOrder || 'asc',
            page,
            limit,
            offset
        });
        res.setHeader('Cache-Control', 'public, max-age=300');
        return res.json(result);
    } catch (err) {
        return next(err);
    }
}

function listSubjects(req, res, next) {
    try {
        const result = resourceService.getSubjects({
            semester: req.query?.semester
        });
        res.setHeader('Cache-Control', 'public, max-age=300');
        return res.json(result);
    } catch (err) {
        return next(err);
    }
}

module.exports = {
    listPyqs,
    getPyqById,
    listCourses,
    listSubjects
};
