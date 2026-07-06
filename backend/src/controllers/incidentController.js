const Incident = require('../models/Incident');
const IncidentEvent = require('../models/IncidentEvent');
const ResponderAssignment = require('../models/ResponderAssignment');
const incidentService = require('../services/incidentService');
const { sendSuccess } = require('../utils/response');
const { NotFoundError } = require('../utils/errors');
const { filterDataByTier } = require('../utils/tierAccess');

exports.createIncident = async (req, res, next) => {
  try {
    const incident = await incidentService.createIncident(req.userId, req.validatedBody);
    return sendSuccess(res, { incident }, 'SOS alert dispatched', 201);
  } catch (error) {
    next(error);
  }
};

exports.getIncident = async (req, res, next) => {
  try {
    const incident = await Incident.findById(req.params.id)
      .populate('userId', 'fullName phone address landmark');

    if (!incident) throw new NotFoundError('Incident not found');

    let data = { incident: incident.toObject() };

    if (req.responder && req.responderTier) {
      data = filterDataByTier(data, req.responderTier);
    }

    return sendSuccess(res, data, 'Incident details retrieved');
  } catch (error) {
    next(error);
  }
};

exports.resolveIncident = async (req, res, next) => {
  try {
    const incident = await incidentService.resolveIncident(req.params.id, req.userId);
    if (!incident) throw new NotFoundError('Incident not found');
    return sendSuccess(res, { incident }, 'Incident resolved');
  } catch (error) {
    next(error);
  }
};

exports.panicLock = async (req, res, next) => {
  try {
    const incident = await Incident.findOne({ _id: req.params.id, userId: req.userId });
    if (!incident) throw new NotFoundError('Incident not found');

    incident.panicLocked = !incident.panicLocked;
    incident.panicLockedAt = incident.panicLocked ? new Date() : null;
    await incident.save();

    await IncidentEvent.create({
      incidentId: incident._id,
      eventType: 'panic_lock',
      title: incident.panicLocked ? 'Panic Lock Activated' : 'Panic Lock Deactivated',
      description: incident.panicLocked ? 'All data sharing suspended' : 'Data sharing resumed',
      status: 'done',
    });

    return sendSuccess(res, { incident }, incident.panicLocked ? 'Panic lock activated' : 'Panic lock deactivated');
  } catch (error) {
    next(error);
  }
};

exports.getIncidentEvents = async (req, res, next) => {
  try {
    const incident = await Incident.findById(req.params.id);
    if (!incident) throw new NotFoundError('Incident not found');

    const events = await incidentService.getIncidentEvents(req.params.id);
    return sendSuccess(res, { events }, 'Incident timeline retrieved');
  } catch (error) {
    next(error);
  }
};
