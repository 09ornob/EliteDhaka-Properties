const express = require('express');
const controller = require('./controller');
const validate = require('../../shared/middlewares/validate.middleware');
const { protect } = require('../../shared/middlewares/auth.middleware');
const { authLimiter } = require('../../shared/middlewares/rateLimiter');
const {
  loginSchema,
  refreshTokenSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  changePasswordSchema,
} = require('./validation');

const router = express.Router();

router.post('/login', authLimiter, validate(loginSchema), controller.login);
router.post('/refresh-token', validate(refreshTokenSchema), controller.refreshToken);
router.post('/forgot-password', authLimiter, validate(forgotPasswordSchema), controller.forgotPassword);
router.post('/reset-password/:token', validate(resetPasswordSchema), controller.resetPassword);

// Protected
router.post('/logout', protect, controller.logout);
router.post('/change-password', protect, validate(changePasswordSchema), controller.changePassword);
router.get('/me', protect, controller.getMe);

module.exports = router;
