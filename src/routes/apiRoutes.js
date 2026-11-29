const express = require('express');
const { config } = require('../config/env');
const { createRateLimiter } = require('../middleware/security');
const { requireSupabase, requireAuth, optionalAuth } = require('../middleware/auth');

const healthController = require('../controllers/healthController');
const authController = require('../controllers/authController');
const telemetryController = require('../controllers/telemetryController');
const resourceController = require('../controllers/resourceController');
const chatController = require('../controllers/chatController');
const plannerController = require('../controllers/plannerController');

const router = express.Router();

const authRateLimit = createRateLimiter({
    windowMs: config.rateLimits.auth.windowMs,
    max: config.rateLimits.auth.max,
    keyPrefix: 'auth'
});

const apiRateLimit = createRateLimiter({
    windowMs: config.rateLimits.api.windowMs,
    max: config.rateLimits.api.max,
    keyPrefix: 'api'
});

const chatRateLimit = createRateLimiter({
    windowMs: config.rateLimits.chat.windowMs,
    max: config.rateLimits.chat.max,
    keyPrefix: 'chat'
});

router.use(apiRateLimit);

// Health & Readiness
router.get('/health', healthController.getHealth);

// Authentication & User Session Management (Existing + Hardened Endpoints)
router.post('/signup', authRateLimit, requireSupabase, authController.signup);
router.post('/login', authRateLimit, requireSupabase, authController.login);
router.post('/logout', authController.logout);
router.get('/auth/me', requireAuth, authController.me);
router.post('/auth/refresh', authRateLimit, requireSupabase, authController.refresh);
router.post('/auth/forgot-password', authRateLimit, requireSupabase, authController.forgotPassword);

// Telemetry & Activity History
router.post('/track', requireSupabase, optionalAuth, telemetryController.track);
router.get('/activity', requireAuth, telemetryController.getActivity);

// Academic Resources (Paginated, Filtered, Sorted Read APIs)
router.get('/resources/pyqs', resourceController.listPyqs);
router.get('/resources/courses', resourceController.listCourses);
router.get('/resources/subjects', resourceController.listSubjects);

// Custom Zero-API Chatbot
router.post('/chat', chatRateLimit, chatController.chat);

// Study Planner & Exam Tracker (Strictly User-Isolated via requireAuth + Supabase RLS)
router.get('/planner/dashboard', requireAuth, plannerController.getDashboard);
router.get('/planner/schedule', requireAuth, plannerController.getSchedule);

router.get('/planner/exams', requireAuth, plannerController.listExams);
router.post('/planner/exams', requireAuth, plannerController.createExam);
router.patch('/planner/exams/:id', requireAuth, plannerController.updateExam);
router.delete('/planner/exams/:id', requireAuth, plannerController.deleteExam);

router.get('/planner/plans', requireAuth, plannerController.listPlans);
router.post('/planner/plans', requireAuth, plannerController.createPlan);
router.patch('/planner/plans/:id', requireAuth, plannerController.updatePlan);
router.delete('/planner/plans/:id', requireAuth, plannerController.deletePlan);

router.get('/planner/tasks', requireAuth, plannerController.listTasks);
router.post('/planner/tasks', requireAuth, plannerController.createTask);
router.patch('/planner/tasks/:id', requireAuth, plannerController.updateTask);
router.delete('/planner/tasks/:id', requireAuth, plannerController.deleteTask);

router.get('/planner/reminders', requireAuth, plannerController.listReminders);
router.post('/planner/reminders', requireAuth, plannerController.createReminder);
router.patch('/planner/reminders/:id', requireAuth, plannerController.updateReminder);
router.delete('/planner/reminders/:id', requireAuth, plannerController.deleteReminder);

module.exports = router;
