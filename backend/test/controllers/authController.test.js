const { connectTestDB, clearTestDB, disconnectTestDB } = require('../helpers/mongo');
const authController = require('../../src/controllers/authController');
const authService = require('../../src/services/authService');
const User = require('../../src/models/User');

beforeAll(async () => { await connectTestDB(); });
afterAll(async () => { await disconnectTestDB(); });
afterEach(async () => { await clearTestDB(); });

describe('Auth Controller', () => {
  const mockRes = () => {
    const res = {};
    res.status = jest.fn().mockReturnValue(res);
    res.json = jest.fn().mockReturnValue(res);
    return res;
  };

  describe('register', () => {
    it('should return 201 with user and tokens', async () => {
      const req = {
        validatedBody: {
          fullName: 'Test User',
          email: 'test@example.com',
          phone: '+2348012345678',
          password: 'MyPass123!',
        },
      };
      const res = mockRes();
      const next = jest.fn();

      await authController.register(req, res, next);

      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalled();

      const responseData = res.json.mock.calls[0][0];
      expect(responseData.status).toBe('success');
      expect(responseData.data.user).toBeDefined();
      expect(responseData.data.accessToken).toBeDefined();
      expect(responseData.data.refreshToken).toBeDefined();
    });

    it('should call next with error for duplicate registration', async () => {
      const userData = {
        fullName: 'Test User',
        email: 'test@example.com',
        phone: '+2348012345678',
        password: 'MyPass123!',
      };

      await User.create({
        ...userData,
        passwordHash: userData.password,
      });

      const req = { validatedBody: userData };
      const res = mockRes();
      const next = jest.fn();

      await authController.register(req, res, next);

      expect(next).toHaveBeenCalled();
      const error = next.mock.calls[0][0];
      expect(error.statusCode).toBe(409);
    });
  });

  describe('login', () => {
    beforeEach(async () => {
      await User.create({
        fullName: 'Test User',
        email: 'test@example.com',
        phone: '+2348012345678',
        passwordHash: 'MyPass123!',
      });
    });

    it('should return 200 with tokens on successful login', async () => {
      const req = { validatedBody: { email: 'test@example.com', password: 'MyPass123!' } };
      const res = mockRes();
      const next = jest.fn();

      await authController.login(req, res, next);

      expect(res.json).toHaveBeenCalled();
      const responseData = res.json.mock.calls[0][0];
      expect(responseData.status).toBe('success');
      expect(responseData.data.accessToken).toBeDefined();
    });

    it('should call next with error for invalid credentials', async () => {
      const req = { validatedBody: { email: 'test@example.com', password: 'wrong' } };
      const res = mockRes();
      const next = jest.fn();

      await authController.login(req, res, next);

      expect(next).toHaveBeenCalled();
      const error = next.mock.calls[0][0];
      expect(error.statusCode).toBe(401);
    });
  });

  describe('getMe', () => {
    it('should return the authenticated user', async () => {
      const user = await User.create({
        fullName: 'Test User',
        email: 'test@example.com',
        phone: '+2348012345678',
        passwordHash: 'MyPass123!',
      });

      const req = { user };
      const res = mockRes();
      const next = jest.fn();

      await authController.getMe(req, res, next);

      expect(res.json).toHaveBeenCalled();
      const responseData = res.json.mock.calls[0][0];
      expect(responseData.data.user.fullName).toBe('Test User');
    });
  });
});
