const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { authLimiter, apiLimiter } = require('../middleware/rateLimiter');
const adminController = require('../controllers/adminController');
const { adminAuth } = require('../middleware/auth');

router.post('/login', authLimiter, [
  body('username').notEmpty(),
  body('password').notEmpty()
], adminController.login);

router.get('/dashboard', apiLimiter, adminAuth, adminController.getDashboard);
router.get('/users', apiLimiter, adminAuth, adminController.getUsers);
router.get('/sessions', apiLimiter, adminAuth, adminController.getSessions);
router.post('/stop-session', apiLimiter, adminAuth, adminController.stopSession);
router.post('/lock-server', apiLimiter, adminAuth, adminController.lockServer);
router.post('/unlock-server', apiLimiter, adminAuth, adminController.unlockServer);
router.post('/create-admin', apiLimiter, adminAuth, adminController.createAdmin);

module.exports = router;
