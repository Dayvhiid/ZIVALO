const { ValidationError } = require('../utils/errors');

const validate = (schema) => {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const errors = result.error.errors.map(e => ({
        field: e.path.join('.'),
        message: e.message,
      }));
      return next(new ValidationError('Invalid request data', errors));
    }
    req.validatedBody = result.data;
    next();
  };
};

module.exports = { validate };
