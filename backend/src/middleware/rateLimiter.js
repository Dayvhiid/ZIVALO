const rateLimit = require('express-rate-limit');

const createRateLimiter = (windowMs, max, message) => {
  return rateLimit({
    windowMs,
    max,
    message: {
      status: 'error',
      code: 'RATE_LIMITED',
      message: message || 'Too many requests, please try again later',
    },
    standardHeaders: true,
    legacyHeaders: false,
  });
};

const sosLimiter = createRateLimiter(60 * 60 * 1000, 3, 'SOS trigger limit reached (3 per hour)');
const loginLimiter = createRateLimiter(15 * 60 * 1000, 5, 'Too many login attempts, try again in 15 minutes');
const passwordResetLimiter = createRateLimiter(24 * 60 * 60 * 1000, 3, 'Password reset limit reached (3 per day)');
const responderRegistrationLimiter = createRateLimiter(7 * 24 * 60 * 60 * 1000, 1, 'Responder registration limit (1 per week)');

module.exports = { sosLimiter, loginLimiter, passwordResetLimiter, responderRegistrationLimiter };
