const dispatchService = require('../services/dispatchService');
const { sendSuccess } = require('../utils/response');
const { NotFoundError } = require('../utils/errors');
const { filterDataByTier } = require('../utils/tierAccess');
const Incident = require('../models/Incident');

exports.listDispatches = async (req, res, next) => {
  try {
    const dispatches = await dispatchService.getActiveDispatches(req.responder._id);
    return sendSuccess(res, { dispatches }, 'Active dispatches retrieved');
  } catch (error) {
    next(error);
  }
};

exports.acceptDispatch = async (req, res, next) => {
  try {
    const assignment = await dispatchService.acceptDispatch(req.params.id, req.responder._id);
    if (!assignment) throw new NotFoundError('Dispatch not found or already accepted');

    const incident = await Incident.findById(assignment.incidentId)
      .populate('userId', 'fullName phone');

    let incidentData = incident ? incident.toObject() : null;
    if (incidentData && req.responderTier) {
      incidentData = filterDataByTier({ incident: incidentData }, req.responderTier).incident;
    }

    return sendSuccess(res, { assignment, incident: incidentData }, 'Dispatch accepted');
  } catch (error) {
    next(error);
  }
};

exports.rejectDispatch = async (req, res, next) => {
  try {
    const assignment = await dispatchService.rejectDispatch(req.params.id, req.responder._id);
    if (!assignment) throw new NotFoundError('Dispatch not found');
    return sendSuccess(res, null, 'Dispatch passed');
  } catch (error) {
    next(error);
  }
};

exports.markArrived = async (req, res, next) => {
  try {
    const assignment = await dispatchService.markArrived(req.params.id, req.responder._id);
    if (!assignment) throw new NotFoundError('Assignment not found');
    return sendSuccess(res, { assignment }, 'Marked as arrived');
  } catch (error) {
    next(error);
  }
};

exports.markResolved = async (req, res, next) => {
  try {
    const assignment = await dispatchService.markResolved(req.params.id, req.responder._id);
    if (!assignment) throw new NotFoundError('Assignment not found');
    return sendSuccess(res, { assignment }, 'Incident marked as resolved');
  } catch (error) {
    next(error);
  }
};
