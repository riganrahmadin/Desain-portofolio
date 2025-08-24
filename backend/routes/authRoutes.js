const express = require('express');
const {
  adminLogin,
  adminLogout,
  getMe
} = require('../middleware/auth');
const { protect } = require('../middleware/auth');
const rateLimit = require('express-rate-limit');

const router = express.Router();

// Rate limiting for login attempts
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // limit each IP to 5 requests per windowMs
  message: {
    success: false,
    message: 'Too many login attempts, please try again later.'
  },
  standardHeaders: true,
  legacyHeaders: false
});

// Auth routes
router.post('/login', loginLimiter, adminLogin);
router.get('/logout', adminLogout);
router.get('/me', protect, getMe);

module.exports = router;