const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { authLimiter } = require('../middleware/rateLimiter');
const authController = require('../controllers/authController');
const { auth } = require('../middleware/auth');

router.post('/register', authLimiter, [
  body('phoneNumber').notEmpty().withMessage('Phone number is required'),
  body('countryCode').notEmpty().withMessage('Country code is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
], authController.register);

router.post('/login', authLimiter, [
  body('phoneNumber').notEmpty(),
  body('password').notEmpty()
], authController.login);

router.get('/me', auth, authController.getMe);

module.exports = router;
