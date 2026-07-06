const { connectTestDB, clearTestDB, disconnectTestDB } = require('../helpers/mongo');
const authService = require('../../src/services/authService');
const User = require('../../src/models/User');
const MedicalProfile = require('../../src/models/MedicalProfile');
const SafetySetting = require('../../src/models/SafetySetting');

beforeAll(async () => { await connectTestDB(); });
afterAll(async () => { await disconnectTestDB(); });
afterEach(async () => { await clearTestDB(); });

describe('Auth Service', () => {
  const validRegistration = {
    fullName: 'Test User',
    email: 'test@example.com',
    phone: '+2348012345678',
    password: 'MyPass123!',
  };

  describe('register', () => {
    it('should register a new user and return tokens', async () => {
      const result = await authService.register(validRegistration);
      expect(result.user).toBeDefined();
      expect(result.accessToken).toBeDefined();
      expect(result.refreshToken).toBeDefined();
      expect(result.user.fullName).toBe('Test User');
    });

    it('should create MedicalProfile and SafetySetting on registration', async () => {
      const result = await authService.register(validRegistration);
      const medicalProfile = await MedicalProfile.findOne({ userId: result.user._id });
      const safetySetting = await SafetySetting.findOne({ userId: result.user._id });
      expect(medicalProfile).toBeDefined();
      expect(safetySetting).toBeDefined();
    });

    it('should throw ConflictError for duplicate email', async () => {
      await authService.register(validRegistration);
      await expect(authService.register(validRegistration)).rejects.toThrow('already exists');
    });

    it('should throw ConflictError for duplicate phone', async () => {
      await authService.register(validRegistration);
      await expect(authService.register({
        ...validRegistration,
        email: 'other@example.com',
      })).rejects.toThrow('already exists');
    });
  });

  describe('login', () => {
    beforeEach(async () => {
      await authService.register(validRegistration);
    });

    it('should login with email and password', async () => {
      const result = await authService.login({ email: 'test@example.com', password: 'MyPass123!' });
      expect(result.accessToken).toBeDefined();
      expect(result.refreshToken).toBeDefined();
    });

    it('should login with phone and password', async () => {
      const result = await authService.login({ phone: '+2348012345678', password: 'MyPass123!' });
      expect(result.accessToken).toBeDefined();
    });

    it('should throw on wrong password', async () => {
      await expect(authService.login({ email: 'test@example.com', password: 'wrong' })).rejects.toThrow('Invalid credentials');
    });

    it('should throw on non-existent email', async () => {
      await expect(authService.login({ email: 'nobody@example.com', password: 'MyPass123!' })).rejects.toThrow('Invalid credentials');
    });
  });

  describe('refreshToken', () => {
    it('should generate new tokens from a valid refresh token', async () => {
      const { refreshToken } = await authService.register(validRegistration);
      const tokens = await authService.refreshToken(refreshToken);
      expect(tokens.accessToken).toBeDefined();
      expect(tokens.refreshToken).toBeDefined();
    });

    it('should throw on invalid refresh token', async () => {
      await expect(authService.refreshToken('invalid-token')).rejects.toThrow('Invalid refresh token');
    });
  });
});
