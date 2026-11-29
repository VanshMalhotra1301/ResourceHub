const plannerService = require('../services/plannerService');
const { validatePagination } = require('../utils/validators');

async function getDashboard(req, res, next) {
    try {
        const result = await plannerService.getDashboard({
            userId: req.user.id,
            accessToken: req.accessToken
        });
        return res.json(result);
    } catch (err) {
        return next(err);
    }
}

async function listExams(req, res, next) {
    try {
        const { page, limit, offset } = validatePagination(req.query);
        const result = await plannerService.listExams({
            userId: req.user.id,
            accessToken: req.accessToken,
            page,
            limit,
            offset,
            status: req.query?.status || '',
            priority: req.query?.priority || '',
            subject: req.query?.subject || '',
            sortOrder: req.query?.sortOrder === 'desc' ? 'desc' : 'asc'
        });
        return res.json(result);
    } catch (err) {
        return next(err);
    }
}

async function createExam(req, res, next) {
    try {
        const result = await plannerService.createExam({
            userId: req.user.id,
            accessToken: req.accessToken,
            payload: req.body
        });
        return res.status(201).json(result);
    } catch (err) {
        return next(err);
    }
}

async function updateExam(req, res, next) {
    try {
        const result = await plannerService.updateExam({
            userId: req.user.id,
            accessToken: req.accessToken,
            id: req.params.id,
            payload: req.body
        });
        return res.json(result);
    } catch (err) {
        return next(err);
    }
}

async function deleteExam(req, res, next) {
    try {
        const result = await plannerService.deleteExam({
            userId: req.user.id,
            accessToken: req.accessToken,
            id: req.params.id
        });
        return res.json(result);
    } catch (err) {
        return next(err);
    }
}

async function listPlans(req, res, next) {
    try {
        const { page, limit, offset } = validatePagination(req.query);
        const result = await plannerService.listPlans({
            userId: req.user.id,
            accessToken: req.accessToken,
            page,
            limit,
            offset,
            subject: req.query?.subject || '',
            status: req.query?.status || ''
        });
        return res.json(result);
    } catch (err) {
        return next(err);
    }
}

async function createPlan(req, res, next) {
    try {
        const result = await plannerService.createPlan({
            userId: req.user.id,
            accessToken: req.accessToken,
            payload: req.body
        });
        return res.status(201).json(result);
    } catch (err) {
        return next(err);
    }
}

async function updatePlan(req, res, next) {
    try {
        const result = await plannerService.updatePlan({
            userId: req.user.id,
            accessToken: req.accessToken,
            id: req.params.id,
            payload: req.body
        });
        return res.json(result);
    } catch (err) {
        return next(err);
    }
}

async function deletePlan(req, res, next) {
    try {
        const result = await plannerService.deletePlan({
            userId: req.user.id,
            accessToken: req.accessToken,
            id: req.params.id
        });
        return res.json(result);
    } catch (err) {
        return next(err);
    }
}

async function listTasks(req, res, next) {
    try {
        const { page, limit, offset } = validatePagination(req.query, { page: 1, limit: 30, maxLimit: 100 });
        const result = await plannerService.listTasks({
            userId: req.user.id,
            accessToken: req.accessToken,
            page,
            limit,
            offset,
            planId: req.query?.plan_id || '',
            subject: req.query?.subject || '',
            status: req.query?.status || '',
            priority: req.query?.priority || '',
            isDailyGoal: req.query?.is_daily_goal || '',
            date: req.query?.date || '',
            from: req.query?.from || '',
            to: req.query?.to || '',
            sortOrder: req.query?.sortOrder === 'desc' ? 'desc' : 'asc'
        });
        return res.json(result);
    } catch (err) {
        return next(err);
    }
}

async function createTask(req, res, next) {
    try {
        const result = await plannerService.createTask({
            userId: req.user.id,
            accessToken: req.accessToken,
            payload: req.body
        });
        return res.status(201).json(result);
    } catch (err) {
        return next(err);
    }
}

async function updateTask(req, res, next) {
    try {
        const result = await plannerService.updateTask({
            userId: req.user.id,
            accessToken: req.accessToken,
            id: req.params.id,
            payload: req.body
        });
        return res.json(result);
    } catch (err) {
        return next(err);
    }
}

async function deleteTask(req, res, next) {
    try {
        const result = await plannerService.deleteTask({
            userId: req.user.id,
            accessToken: req.accessToken,
            id: req.params.id
        });
        return res.json(result);
    } catch (err) {
        return next(err);
    }
}

async function getSchedule(req, res, next) {
    try {
        const view = ['daily', 'weekly', 'monthly'].includes(req.query?.view) ? req.query.view : 'weekly';
        const result = await plannerService.getSchedule({
            userId: req.user.id,
            accessToken: req.accessToken,
            view,
            date: req.query?.date || ''
        });
        return res.json(result);
    } catch (err) {
        return next(err);
    }
}

async function listReminders(req, res, next) {
    try {
        const result = await plannerService.listReminders({
            userId: req.user.id,
            accessToken: req.accessToken
        });
        return res.json(result);
    } catch (err) {
        return next(err);
    }
}

async function createReminder(req, res, next) {
    try {
        const result = await plannerService.createReminder({
            userId: req.user.id,
            accessToken: req.accessToken,
            payload: req.body
        });
        return res.status(201).json(result);
    } catch (err) {
        return next(err);
    }
}

async function updateReminder(req, res, next) {
    try {
        const result = await plannerService.updateReminder({
            userId: req.user.id,
            accessToken: req.accessToken,
            id: req.params.id,
            payload: req.body
        });
        return res.json(result);
    } catch (err) {
        return next(err);
    }
}

async function deleteReminder(req, res, next) {
    try {
        const result = await plannerService.deleteReminder({
            userId: req.user.id,
            accessToken: req.accessToken,
            id: req.params.id
        });
        return res.json(result);
    } catch (err) {
        return next(err);
    }
}

module.exports = {
    getDashboard,
    listExams,
    createExam,
    updateExam,
    deleteExam,
    listPlans,
    createPlan,
    updatePlan,
    deletePlan,
    listTasks,
    createTask,
    updateTask,
    deleteTask,
    getSchedule,
    listReminders,
    createReminder,
    updateReminder,
    deleteReminder
};
