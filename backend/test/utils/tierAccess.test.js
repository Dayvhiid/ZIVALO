const { canAccessResource, filterDataByTier } = require('../../src/utils/tierAccess');

describe('Tier Access Utils', () => {
  describe('canAccessResource', () => {
    it('should return true for T1 accessing gps_trail', () => {
      expect(canAccessResource(1, 'gps_trail')).toBe(true);
    });

    it('should return false for T3 accessing gps_trail', () => {
      expect(canAccessResource(3, 'gps_trail')).toBe(false);
    });

    it('should return true for T2 accessing video_rear', () => {
      expect(canAccessResource(2, 'video_rear')).toBe(true);
    });

    it('should return true for T3 accessing incident_details', () => {
      expect(canAccessResource(3, 'incident_details')).toBe(true);
    });

    it('should return false for invalid tier', () => {
      expect(canAccessResource(0, 'video_front')).toBe(false);
      expect(canAccessResource(4, 'video_front')).toBe(false);
    });

    it('should return false for unknown resource type', () => {
      expect(canAccessResource(1, 'unknown_resource')).toBe(false);
    });
  });

  describe('filterDataByTier', () => {
    const fullData = {
      medicalProfile: {
        bloodType: 'O+',
        age: 30,
        conditions: 'Asthma',
        medications: 'Ventolin',
      },
      emergencyContacts: [{ name: 'Emergency Contact' }],
      gpsTrail: [{ lat: 1, lng: 2 }],
      videoFront: 'url-to-front-cam',
      videoRear: 'url-to-rear-cam',
      evidence: 'sensitive-evidence',
    };

    it('should return all data for T1', () => {
      const filtered = filterDataByTier(fullData, 1);
      expect(filtered.medicalProfile).toBeDefined();
      expect(filtered.medicalProfile.conditions).toBe('Asthma');
      expect(filtered.emergencyContacts).toBeDefined();
      expect(filtered.gpsTrail).toBeDefined();
      expect(filtered.videoFront).toBeDefined();
    });

    it('should strip sensitive data for T3', () => {
      const filtered = filterDataByTier(fullData, 3);
      expect(filtered.medicalProfile).toBeUndefined();
      expect(filtered.emergencyContacts).toBeUndefined();
      expect(filtered.gpsTrail).toBeUndefined();
      expect(filtered.videoFront).toBeUndefined();
    });

    it('should return basic medical info for T2', () => {
      const filtered = filterDataByTier(fullData, 2);
      expect(filtered.medicalProfile).toBeDefined();
      expect(filtered.medicalProfile.bloodType).toBe('O+');
      expect(filtered.medicalProfile.age).toBe(30);
      expect(filtered.medicalProfile.conditions).toBeUndefined();
      expect(filtered.medicalProfile.medications).toBeUndefined();
      expect(filtered.emergencyContacts).toBeUndefined();
    });

    it('should return null for null input', () => {
      expect(filterDataByTier(null, 1)).toBeNull();
    });
  });
});
