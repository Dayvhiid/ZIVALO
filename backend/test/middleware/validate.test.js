const { validate } = require('../../src/middleware/validate');
const { z } = require('zod');

describe('Validate Middleware', () => {
  const testSchema = z.object({
    name: z.string().min(2),
    age: z.number().int().min(0),
  });

  const mockReqRes = (body) => {
    const req = { body };
    const res = {};
    res.status = jest.fn().mockReturnValue(res);
    res.json = jest.fn().mockReturnValue(res);
    return { req, res };
  };

  it('should pass valid data and set req.validatedBody', () => {
    const { req, res } = mockReqRes({ name: 'John', age: 25 });
    const next = jest.fn();

    validate(testSchema)(req, res, next);

    expect(next).toHaveBeenCalled();
    expect(req.validatedBody).toEqual({ name: 'John', age: 25 });
  });

  it('should call next with ValidationError for invalid data', () => {
    const { req, res } = mockReqRes({ name: 'J', age: -1 });
    const next = jest.fn();

    validate(testSchema)(req, res, next);

    expect(next).toHaveBeenCalled();
    const error = next.mock.calls[0][0];
    expect(error.statusCode).toBe(400);
    expect(error.code).toBe('VALIDATION_ERROR');
    expect(error.errors.length).toBeGreaterThan(0);
  });

  it('should call next with ValidationError for missing required fields', () => {
    const { req, res } = mockReqRes({});
    const next = jest.fn();

    validate(testSchema)(req, res, next);

    expect(next).toHaveBeenCalled();
    const error = next.mock.calls[0][0];
    expect(error.statusCode).toBe(400);
  });
});
