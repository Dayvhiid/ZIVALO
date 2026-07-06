const ResponderAssignment = require('../models/ResponderAssignment');
const Incident = require('../models/Incident');
const IncidentEvent = require('../models/IncidentEvent');
const notificationService = require('./notificationService');
const logger = require('../utils/logger');

const getActiveDispatches = async (responderId) => {
  return ResponderAssignment.find({
    responderId,
    status: 'dispatched',
  }).populate({
    path: 'incidentId',
    select: 'triggerType latitude longitude locationName status createdAt userId',
    populate: { path: 'userId', select: 'fullName' },
  }).sort({ createdAt: -1 });
};

const acceptDispatch = async (assignmentId, responderId) => {
  const assignment = await ResponderAssignment.findOne({
    _id: assignmentId,
    responderId,
    status: 'dispatched',
  });

  if (!assignment) return null;

  assignment.status = 'en-route';
  assignment.acceptedAt = new Date();
  await assignment.save();

  const incident = await Incident.findById(assignment.incidentId);
  if (incident && incident.status === 'Active') {
    incident.status = 'Responding';
    await incident.save();
  }

  await IncidentEvent.create({
    incidentId: assignment.incidentId,
    eventType: 'responder_accepted',
    title: 'Responder En Route',
    description: 'A responder has accepted and is en route',
    status: 'done',
  });

  notifyVictimResponderAccepted(assignment.incidentId, assignment.responderId);

  return assignment;
};

const notifyVictimResponderAccepted = async (incidentId, responderId) => {
  try {
    const incident = await Incident.findById(incidentId);
    if (!incident) return;

    const assignment = await ResponderAssignment.findOne({ incidentId, responderId }).populate({
      path: 'responderId',
      select: 'profession organization',
    });

    const responderName = assignment?.responderId?.organization || 'A responder';

    await notificationService.notifyUser(
      incident.userId,
      'Responder En Route',
      `${responderName} is on the way to your location`,
      { incidentId: incident._id.toString(), type: 'responder_accepted' }
    );
  } catch (error) {
    logger.error('Failed to notify victim of responder acceptance', { incidentId, error: error.message });
  }
};

const rejectDispatch = async (assignmentId, responderId) => {
  const assignment = await ResponderAssignment.findOneAndUpdate(
    { _id: assignmentId, responderId, status: 'dispatched' },
    { status: 'rejected', rejectedAt: new Date() },
    { new: true }
  );

  if (!assignment) return null;

  const newResponders = await ResponderAssignment.find({
    incidentId: assignment.incidentId,
    status: 'dispatched',
  });

  if (newResponders.length === 0) {
    const incident = await Incident.findById(assignment.incidentId);
    if (incident) {
      incident.status = 'Active';
      await incident.save();
    }
  }

  return assignment;
};

const markArrived = async (assignmentId, responderId) => {
  const assignment = await ResponderAssignment.findOneAndUpdate(
    { _id: assignmentId, responderId, status: 'en-route' },
    { status: 'arrived', arrivedAt: new Date() },
    { new: true }
  );

  if (!assignment) return null;

  await IncidentEvent.create({
    incidentId: assignment.incidentId,
    eventType: 'responder_arrived',
    title: 'Responder Arrived',
    description: 'Responder has arrived on scene',
    status: 'done',
  });

  notifyVictimResponderArrived(assignment.incidentId);

  return assignment;
};

const notifyVictimResponderArrived = async (incidentId) => {
  try {
    const incident = await Incident.findById(incidentId);
    if (!incident) return;

    await notificationService.notifyUser(
      incident.userId,
      'Responder Has Arrived',
      'A responder is now on scene',
      { incidentId: incident._id.toString(), type: 'responder_arrived' }
    );
  } catch (error) {
    logger.error('Failed to notify victim of responder arrival', { incidentId, error: error.message });
  }
};

const markResolved = async (assignmentId, responderId) => {
  const assignment = await ResponderAssignment.findOneAndUpdate(
    { _id: assignmentId, responderId, status: { $in: ['en-route', 'arrived'] } },
    { status: 'resolved', resolvedAt: new Date() },
    { new: true }
  );

  if (!assignment) return null;

  const incident = await Incident.findById(assignment.incidentId);
  if (incident) {
    incident.status = 'Resolved';
    incident.resolvedAt = new Date();
    await incident.save();
  }

  await IncidentEvent.create({
    incidentId: assignment.incidentId,
    eventType: 'incident_resolved',
    title: 'Incident Resolved',
    description: 'Responder marked incident as resolved',
    status: 'done',
  });

  notifyVictimIncidentResolved(assignment.incidentId);

  return assignment;
};

const notifyVictimIncidentResolved = async (incidentId) => {
  try {
    const incident = await Incident.findById(incidentId);
    if (!incident) return;

    await notificationService.notifyUser(
      incident.userId,
      'Incident Resolved',
      'Your emergency incident has been resolved',
      { incidentId: incident._id.toString(), type: 'incident_resolved' }
    );
  } catch (error) {
    logger.error('Failed to notify victim of resolution', { incidentId, error: error.message });
  }
};

module.exports = { getActiveDispatches, acceptDispatch, rejectDispatch, markArrived, markResolved };
