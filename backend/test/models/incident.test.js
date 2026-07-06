const { connectTestDB, clearTestDB, disconnectTestDB } = require('../helpers/mongo');
const Incident = require('../../src/models/Incident');
const User = require('../../src/models/User');

beforeAll(async () => { await connectTestDB(); });
afterAll(async () => { await disconnectTestDB(); });
afterEach(async () => { await clearTestDB(); });

describe('Incident Model', () => {
  let userId;

  beforeEach(async () => {
    const user = await User.create({
      fullName: 'Test User',
      email: 'test@example.com',
      phone: '+2348012345678',
      passwordHash: 'MyPass123!',
    });
    userId = user._id;
  });

  const validIncidentData = () => ({
    userId,
    triggerType: 'manual',
    latitude: 6.5244,
    longitude: 3.3792,
    locationName: 'Lagos, Nigeria',
  });

  it('should create an incident successfully', async () => {
    const incident = await Incident.create(validIncidentData());
    expect(incident._id).toBeDefined();
    expect(incident.status).toBe('Active');
    expect(incident.triggerType).toBe('manual');
    expect(incident.panicLocked).toBe(false);
  });

  it('should default status to Active', async () => {
    const incident = await Incident.create(validIncidentData());
    expect(incident.status).toBe('Active');
  });

  it('should accept all trigger types', async () => {
    const types = ['manual', 'shake', 'voice', 'fall'];
    for (const triggerType of types) {
      const incident = await Incident.create({ ...validIncidentData(), triggerType });
      expect(incident.triggerType).toBe(triggerType);
    }
  });

  it('should accept all status values', async () => {
    const statuses = ['Active', 'Responding', 'Resolved'];
    for (const status of statuses) {
      const incident = await Incident.create({ ...validIncidentData(), status });
      expect(incident.status).toBe(status);
    }
  });

  it('should reject invalid trigger type', async () => {
    await expect(Incident.create({ ...validIncidentData(), triggerType: 'invalid' })).rejects.toThrow();
  });

  it('should require coordinates', async () => {
    await expect(Incident.create({ ...validIncidentData(), latitude: undefined })).rejects.toThrow();
    await expect(Incident.create({ ...validIncidentData(), longitude: undefined })).rejects.toThrow();
  });
});
