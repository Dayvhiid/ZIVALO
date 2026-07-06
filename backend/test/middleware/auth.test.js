const { connectTestDB, clearTestDB, disconnectTestDB } = require('../helpers/mongo');
const jwt = require('jsonwebtoken');
const { auth, optionalAuth } = require('../../src/middleware/auth');
const User = require('../../src/models/User');

beforeAll(async () => { await connectTestDB(); });
afterAll(async () => { await disconnectTestDB(); });
afterEach(async () => { await clearTestDB(); });

describe('Auth Middleware', () => {
  let user;
  let token;

  beforeEach(async () => {
    process.env.JWT_SECRET = 'test-secret';
    process.env.JWT_REFRESH_SECRET = 'test-refresh-secret';

    user = await User.create({
      fullName: 'Test User',
      email: 'test@example.com',
      phone: '+2348012345678',
      passwordHash: 'MyPass123!',
    });

    token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '15m' });
  });

  const mockReqRes = (headers = {}) => {
    const req = { headers };
    const res = {};
    res.status = jest.fn().mockReturnValue(res);
    res.json = jest.fn().mockReturnValue(res);
    return { req, res };
  };

  describe('auth', () => {
    it('should set req.user and req.userId for valid token', async () => {
      const { req, res } = mockReqRes({ authorization: `Bearer ${token}` });
      const next = jest.fn();

      await auth(req, res, next);

      expect(req.userId).toEqual(user._id);
      expect(req.user).toBeDefined();
      expect(req.user.fullName).toBe('Test User');
      expect(next).toHaveBeenCalled();
    });

    it('should return 401 if no token provided', async () => {
      const { req, res } = mockReqRes({});
      const next = jest.fn();

      await auth(req, res, next);

      expect(next).toHaveBeenCalled();
      const error = next.mock.calls[0][0];
      expect(error.statusCode).toBe(401);
    });

    it('should return 401 for invalid token', async () => {
      const { req, res } = mockReqRes({ authorization: 'Bearer invalid-token' });
      const next = jest.fn();

      await auth(req, res, next);

      expect(next).toHaveBeenCalled();
      const error = next.mock.calls[0][0];
      expect(error.statusCode).toBe(401);
    });
  });

  describe('optionalAuth', () => {
    it('should set req.user for valid token', async () => {
      const { req, res } = mockReqRes({ authorization: `Bearer ${token}` });
      const next = jest.fn();

      await optionalAuth(req, res, next);

      expect(req.userId).toEqual(user._id);
      expect(next).toHaveBeenCalled();
    });

    it('should continue without user if no token', async () => {
      const { req, res } = mockReqRes({});
      const next = jest.fn();

      await optionalAuth(req, res, next);

      expect(req.user).toBeUndefined();
      expect(next).toHaveBeenCalled();
    });

    it('should continue without user if invalid token', async () => {
      const { req, res } = mockReqRes({ authorization: 'Bearer bad' });
      const next = jest.fn();

      await optionalAuth(req, res, next);

      expect(req.user).toBeUndefined();
      expect(next).toHaveBeenCalled();
    });
  });
});
