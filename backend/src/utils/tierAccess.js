const tierAccess = {
  gps_trail: [1],
  video_front: [1],
  video_rear: [1, 2],
  audio_live: [1, 2],
  medical_profile: [1],
  medical_basic: [1, 2],
  emergency_contacts: [1],
  evidence_download: [1],
  proximity_pin: [1, 2, 3],
  victim_photo: [1, 2],
  incident_details: [1, 2, 3],
};

function canAccessResource(responderTier, resourceType) {
  if (!responderTier || responderTier < 1 || responderTier > 3) return false;
  const allowedTiers = tierAccess[resourceType];
  if (!allowedTiers) return false;
  return allowedTiers.includes(responderTier);
}

function filterDataByTier(data, responderTier) {
  if (!data) return data;

  const filtered = { ...data };

  if (!canAccessResource(responderTier, 'medical_basic')) {
    delete filtered.medicalProfile;
    delete filtered.medical_profile;
  } else if (!canAccessResource(responderTier, 'medical_profile')) {
    if (filtered.medicalProfile) {
      filtered.medicalProfile = {
        bloodType: filtered.medicalProfile.bloodType,
        age: filtered.medicalProfile.age,
      };
    }
  }

  if (!canAccessResource(responderTier, 'emergency_contacts')) {
    delete filtered.emergencyContacts;
    delete filtered.emergency_contacts;
  }

  if (!canAccessResource(responderTier, 'gps_trail')) {
    delete filtered.gpsTrail;
    delete filtered.gps_trail;
  }

  if (!canAccessResource(responderTier, 'video_front')) {
    delete filtered.videoFront;
    delete filtered.video_front;
  }

  if (!canAccessResource(responderTier, 'video_rear')) {
    delete filtered.videoRear;
    delete filtered.video_rear;
  }

  if (!canAccessResource(responderTier, 'evidence_download')) {
    delete filtered.evidence;
    delete filtered.evidenceDownload;
    delete filtered.evidence_download;
  }

  return filtered;
}

module.exports = { canAccessResource, filterDataByTier, tierAccess };
