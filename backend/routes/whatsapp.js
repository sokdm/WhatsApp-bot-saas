const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { apiLimiter } = require('../middleware/rateLimiter');
const whatsappController = require('../controllers/whatsappController');
const { auth, optionalAuth } = require('../middleware/auth');

// Public route - no auth required for initial connection
router.post('/connect', apiLimiter, [
  body('phoneNumber').notEmpty(),
  body('countryCode').notEmpty(),
  body('server').optional()
], whatsappController.connect);

// Protected routes - require auth
router.post('/disconnect', auth, whatsappController.disconnect);
router.get('/sessions', auth, whatsappController.getMySessions);
router.get('/status/:phoneNumber/:serverId?', auth, whatsappController.getStatus);
router.put('/settings', auth, whatsappController.updateSettings);

module.exports = router;
