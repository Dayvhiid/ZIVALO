const errorHandler = require('../../src/middleware/errorHandler');
const { AppError, ValidationError } = require('../../src/utils/errors');

describe('Error Handler Middleware', () => {
  const mockReqRes = () => {
    const req = { method: 'GET', originalUrl: '/test' };
    const res = {};
    res.status = jest.fn().mockReturnValue(res);
    res.json = jest.fn().mockReturnValue(res);
    return { req, res };
  };

  it('should handle operational errors', () => {
    const { req, res } = mockReqRes();
    const next = jest.fn();
    const error = new AppError('Not found', 404, 'NOT_FOUND');

    errorHandler(error, req, res, next);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({
      status: 'error',
      code: 'NOT_FOUND',
      message: 'Not found',
    });
  });

  it('should handle validation errors with field details', () => {
    const { req, res } = mockReqRes();
    const next = jest.fn();
    const errors = [{ field: 'email', message: 'Invalid email' }];
    const error = new ValidationError('Invalid data', errors);

    errorHandler(error, req, res, next);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      status: 'error',
      code: 'VALIDATION_ERROR',
      message: 'Invalid data',
      errors,
    });
  });

  it('should handle unhandled errors with 500', () => {
    const { req, res } = mockReqRes();
    const next = jest.fn();
    const error = new Error('Something unexpected');

    errorHandler(error, req, res, next);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({
      status: 'error',
      code: 'INTERNAL_ERROR',
      message: 'Internal server error',
    });
  });
});
