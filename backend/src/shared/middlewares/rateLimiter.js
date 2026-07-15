const rateLimit = require('express-rate-limit');
const config = require('../config/env');

/**
 * General API limiter applied to the whole app.
 */
const apiLimiter = rateLimit({
  windowMs: config.rateLimit.windowMinutes * 60 * 1000,
  max: config.rateLimit.maxRequests,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, statusCode: 429, message: 'Too many requests, please try again later.' },
});

/**
 * Stricter limiter for sensitive auth endpoints (login, forgot-password) to
 * slow down brute-force / credential-stuffing attempts.
 */
const authLimiter = rateLimit({
  windowMs: config.rateLimit.windowMinutes * 60 * 1000,
  max: config.rateLimit.authMaxRequests,
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  message: { success: false, statusCode: 429, message: 'Too many attempts, please try again later.' },
});

module.exports = { apiLimiter, authLimiter };
