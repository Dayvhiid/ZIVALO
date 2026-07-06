const Incident = require('../models/Incident');
const IncidentEvent = require('../models/IncidentEvent');
const ResponderAssignment = require('../models/ResponderAssignment');
const ResponderProfile = require('../models/ResponderProfile');
const EmergencyContact = require('../models/EmergencyContact');
const User = require('../models/User');
const smsService = require('./smsService');
const notificationService = require('./notificationService');
const logger = require('../utils/logger');

const createIncident = async (userId, data) => {
  const user = await User.findById(userId);
  if (!user) throw new Error('User not found');

  const incident = await Incident.create({
    userId,
    triggerType: data.triggerType,
    latitude: data.latitude,
    longitude: data.longitude,
    locationName: data.locationName || '',
  });

  await IncidentEvent.create({
    incidentId: incident._id,
    eventType: 'sos_triggered',
    title: 'SOS Activated',
    description: `Triggered via ${data.triggerType} activation`,
    status: 'done',
  });

  await IncidentEvent.create({
    incidentId: incident._id,
    eventType: 'encryption',
    title: 'AES-256 Encryption',
    description: 'Evidence stream encryption initialized',
    status: 'pending',
  });

  await IncidentEvent.create({
    incidentId: incident._id,
    eventType: 'sms_dispatch',
    title: 'SMS Dispatch',
    description: 'Emergency services notified',
    status: 'pending',
  });

  await IncidentEvent.create({
    incidentId: incident._id,
    eventType: 'contact_notification',
    title: 'Emergency Contacts Notified',
    description: 'Family contacts alerted',
    status: 'pending',
  });

  const nearbyResponders = await findNearbyResponders(data.latitude, data.longitude);

  for (const responder of nearbyResponders) {
    await ResponderAssignment.create({
      incidentId: incident._id,
      responderId: responder._id,
      userId,
      status: 'dispatched',
    });
  }

  notifyEmergencyContacts(user, incident);
  notifyDispatchedResponders(nearbyResponders, incident, user);

  return incident;
};

const notifyEmergencyContacts = async (user, incident) => {
  try {
    const contacts = await EmergencyContact.find({ userId: user._id });

    for (const contact of contacts) {
      if (contact.phone) {
        const result = await smsService.sendSOSAlert(
          contact.phone,
          user.fullName,
          incident.locationName,
          incident.latitude,
          incident.longitude
        );
        logger.info(`SMS ${result.success ? 'sent' : 'failed'} to contact ${contact.name}`, { phone: contact.phone, result });
      }
    }

    const contactsNotifiedEvent = await IncidentEvent.findOneAndUpdate(
      { incidentId: incident._id, eventType: 'contact_notification' },
      { status: contacts.length > 0 ? 'done' : 'pending' },
      { new: true }
    );
    if (contactsNotifiedEvent) {
      contactsNotifiedEvent.description = `SMS sent to ${contacts.length} emergency contact(s)`;
      await contactsNotifiedEvent.save();
    }
  } catch (error) {
    logger.error('Failed to notify emergency contacts', { incidentId: incident._id, error: error.message });
  }
};

const notifyDispatchedResponders = async (responders, incident, user) => {
  try {
    for (const responder of responders) {
      await notificationService.notifyUser(
        responder.userId?._id || responder.userId,
        '🚨 SOS Alert — Responder Needed',
        `${user.fullName} needs help at ${incident.locationName || 'Unknown location'}`,
        { incidentId: incident._id.toString(), type: 'sos_dispatch' }
      );
    }

    const smsEvent = await IncidentEvent.findOneAndUpdate(
      { incidentId: incident._id, eventType: 'sms_dispatch' },
      { status: responders.length > 0 ? 'done' : 'pending' },
      { new: true }
    );
    if (smsEvent) {
      smsEvent.description = `Dispatched to ${responders.length} nearby responder(s)`;
      await smsEvent.save();
    }
  } catch (error) {
    logger.error('Failed to notify responders', { incidentId: incident._id, error: error.message });
  }
};

const findNearbyResponders = async (latitude, longitude) => {
  const responders = await ResponderProfile.find({
    verificationStatus: 'verified',
    isAvailable: true,
  }).populate('userId');

  const nearby = [];
  for (const responder of responders) {
    if (responder.userId && responder.userId.role === 'responder') {
      nearby.push(responder);
      if (nearby.length >= 10) break;
    }
  }

  nearby.sort((a, b) => a.trustTier - b.trustTier);

  return nearby;
};

const getIncidentEvents = async (incidentId) => {
  return IncidentEvent.find({ incidentId }).sort({ timestamp: 1 });
};

const resolveIncident = async (incidentId, userId) => {
  const incident = await Incident.findById(incidentId);
  if (!incident) return null;

  incident.status = 'Resolved';
  incident.resolvedAt = new Date();
  await incident.save();

  await IncidentEvent.create({
    incidentId: incident._id,
    eventType: 'incident_resolved',
    title: 'Incident Resolved',
    description: 'Incident has been marked as resolved',
    status: 'done',
  });

  return incident;
};

module.exports = { createIncident, findNearbyResponders, getIncidentEvents, resolveIncident };
