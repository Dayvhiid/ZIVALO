const { canAccessResource } = require('../utils/tierAccess');

const enforceAccess = (responderTier, resourceType) => {
  if (!canAccessResource(responderTier, resourceType)) {
    const error = new Error('Insufficient trust tier for this resource');
    error.statusCode = 403;
    error.code = 'FORBIDDEN';
    error.isOperational = true;
    throw error;
  }
};

const filterSensitiveData = (data, responderTier) => {
  if (!data || !responderTier) return data;

  const filtered = { ...data };

  if (filtered.medicalProfile) {
    if (!canAccessResource(responderTier, 'medical_profile')) {
      delete filtered.medicalProfile;
    }
  }

  if (filtered.emergencyContacts && !canAccessResource(responderTier, 'emergency_contacts')) {
    delete filtered.emergencyContacts;
  }

  if (filtered.videoFront && !canAccessResource(responderTier, 'video_front')) {
    delete filtered.videoFront;
  }

  return filtered;
};

module.exports = { enforceAccess, filterSensitiveData };
