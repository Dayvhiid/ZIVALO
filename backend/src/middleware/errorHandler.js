const { sendError } = require('../utils/response');
const { AppError } = require('../utils/errors');
const logger = require('../utils/logger');

const errorHandler = (err, req, res, next) => {
  if (err.isOperational) {
    logger.warn('Operational error', { message: err.message, code: err.code, statusCode: err.statusCode });
    return sendError(res, err.message, err.statusCode, err.code, err.errors);
  }

  if (err.name === 'ValidationError' && err.errors) {
    const errors = Object.values(err.errors).map(e => ({
      field: e.path,
      message: e.message,
    }));
    logger.warn('Validation error', { errors });
    return sendError(res, 'Validation failed', 400, 'VALIDATION_ERROR', errors);
  }

  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    logger.warn('Duplicate key error', { field });
    return sendError(res, `${field} already exists`, 409, 'CONFLICT', [
      { field, message: `This ${field} is already registered` },
    ]);
  }

  if (err.name === 'CastError') {
    logger.warn('Invalid ID format', { value: err.value });
    return sendError(res, 'Invalid ID format', 400, 'VALIDATION_ERROR');
  }

  logger.error('Unhandled error', {
    message: err.message,
    stack: err.stack,
    method: req?.method,
    url: req?.originalUrl,
  });

  if (process.env.SENTRY_DSN) {
    try {
      const Sentry = require('@sentry/node');
      Sentry.captureException(err);
    } catch {
    }
  }

  return sendError(res, 'Internal server error', 500, 'INTERNAL_ERROR');
};

module.exports = errorHandler;
