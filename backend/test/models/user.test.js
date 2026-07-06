const { connectTestDB, clearTestDB, disconnectTestDB } = require('../helpers/mongo');
const User = require('../../src/models/User');

beforeAll(async () => { await connectTestDB(); });
afterAll(async () => { await disconnectTestDB(); });
afterEach(async () => { await clearTestDB(); });

describe('User Model', () => {
  const validUserData = {
    fullName: 'Test User',
    email: 'test@example.com',
    phone: '+2348012345678',
    passwordHash: 'MyPass123!',
  };

  it('should create and save a user successfully', async () => {
    const user = await User.create(validUserData);
    expect(user._id).toBeDefined();
    expect(user.fullName).toBe('Test User');
    expect(user.email).toBe('test@example.com');
    expect(user.role).toBe('civilian');
    expect(user.emailVerified).toBe(false);
    expect(user.phoneVerified).toBe(false);
  });

  it('should hash password on save', async () => {
    const user = await User.create(validUserData);
    expect(user.passwordHash).not.toBe('MyPass123!');
    expect(user.passwordHash).toMatch(/^\$2[ab]\$.+\$.+/);
  });

  it('should exclude passwordHash from JSON output', async () => {
    const user = await User.create(validUserData);
    const json = user.toJSON();
    expect(json.passwordHash).toBeUndefined();
    expect(json.__v).toBeUndefined();
  });

  it('should compare password correctly', async () => {
    const user = await User.create(validUserData);
    const isMatch = await user.comparePassword('MyPass123!');
    expect(isMatch).toBe(true);
  });

  it('should reject wrong password', async () => {
    const user = await User.create(validUserData);
    const isMatch = await user.comparePassword('WrongPass1!');
    expect(isMatch).toBe(false);
  });

  it('should enforce unique email', async () => {
    await User.create(validUserData);
    await expect(User.create(validUserData)).rejects.toThrow();
  });

  it('should set default role to civilian', async () => {
    const user = await User.create(validUserData);
    expect(user.role).toBe('civilian');
  });

  it('should allow responder role', async () => {
    const user = await User.create({ ...validUserData, role: 'responder' });
    expect(user.role).toBe('responder');
  });
});
