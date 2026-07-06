const { connectTestDB, clearTestDB, disconnectTestDB } = require('../helpers/mongo');
const incidentService = require('../../src/services/incidentService');
const Incident = require('../../src/models/Incident');
const IncidentEvent = require('../../src/models/IncidentEvent');
const User = require('../../src/models/User');
const ResponderProfile = require('../../src/models/ResponderProfile');

beforeAll(async () => { await connectTestDB(); });
afterAll(async () => { await disconnectTestDB(); });
afterEach(async () => { await clearTestDB(); });

describe('Incident Service', () => {
  let userId;
  let responderId;

  beforeEach(async () => {
    const user = await User.create({
      fullName: 'Test User',
      email: 'test@example.com',
      phone: '+2348012345678',
      passwordHash: 'MyPass123!',
    });
    userId = user._id;

    const responderUser = await User.create({
      fullName: 'Responder One',
      email: 'responder@example.com',
      phone: '+2348098765432',
      passwordHash: 'MyPass123!',
      role: 'responder',
    });

    const responder = await ResponderProfile.create({
      userId: responderUser._id,
      profession: 'Police Officer',
      organization: 'Nigeria Police Force',
      badgeNumber: 'NPF-001',
      operatingRegion: 'Lagos',
      verificationStatus: 'verified',
      isAvailable: true,
    });
    responderId = responder._id;
  });

  describe('createIncident', () => {
    it('should create an incident with events', async () => {
      const incident = await incidentService.createIncident(userId, {
        triggerType: 'manual',
        latitude: 6.5244,
        longitude: 3.3792,
        locationName: 'Lagos',
      });

      expect(incident).toBeDefined();
      expect(incident.status).toBe('Active');
      expect(incident.triggerType).toBe('manual');

      const events = await IncidentEvent.find({ incidentId: incident._id });
      expect(events.length).toBeGreaterThanOrEqual(4);
    });

    it('should create SOS triggered event', async () => {
      const incident = await incidentService.createIncident(userId, {
        triggerType: 'shake',
        latitude: 6.5244,
        longitude: 3.3792,
      });

      const sosEvent = await IncidentEvent.findOne({ incidentId: incident._id, eventType: 'sos_triggered' });
      expect(sosEvent).toBeDefined();
      expect(sosEvent.title).toBe('SOS Activated');
      expect(sosEvent.status).toBe('done');
    });

    it('should dispatch to nearby verified responders', async () => {
      const incident = await incidentService.createIncident(userId, {
        triggerType: 'manual',
        latitude: 6.5244,
        longitude: 3.3792,
      });

      const ResponderAssignment = require('../../src/models/ResponderAssignment');
      const assignments = await ResponderAssignment.find({ incidentId: incident._id });
      expect(assignments.length).toBeGreaterThanOrEqual(1);
    });

    it('should resolve incident and mark resolvedAt', async () => {
      const incident = await incidentService.createIncident(userId, {
        triggerType: 'manual',
        latitude: 6.5244,
        longitude: 3.3792,
      });

      const resolved = await incidentService.resolveIncident(incident._id, userId);
      expect(resolved.status).toBe('Resolved');
      expect(resolved.resolvedAt).toBeDefined();
    });
  });

  describe('getIncidentEvents', () => {
    it('should return events in chronological order', async () => {
      const incident = await incidentService.createIncident(userId, {
        triggerType: 'manual',
        latitude: 6.5244,
        longitude: 3.3792,
      });

      const events = await incidentService.getIncidentEvents(incident._id);
      expect(events.length).toBeGreaterThan(0);
      for (let i = 1; i < events.length; i++) {
        expect(events[i - 1].timestamp <= events[i].timestamp).toBe(true);
      }
    });
  });
});
