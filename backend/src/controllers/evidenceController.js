const EvidenceRecording = require('../models/EvidenceRecording');
const Incident = require('../models/Incident');
const { sendSuccess } = require('../utils/response');
const { NotFoundError, ForbiddenError } = require('../utils/errors');

exports.uploadEvidence = async (req, res, next) => {
  try {
    const { incidentId, type, encryptionHash, storageUrl, fileSize, mimeType } = req.body;

    const incident = await Incident.findById(incidentId);
    if (!incident) throw new NotFoundError('Incident not found');

    const evidence = await EvidenceRecording.create({
      incidentId,
      userId: req.userId,
      type,
      encryptionHash,
      storageUrl,
      fileSize,
      mimeType,
    });

    return sendSuccess(res, { evidence }, 'Evidence uploaded', 201);
  } catch (error) {
    next(error);
  }
};

exports.listEvidence = async (req, res, next) => {
  try {
    const { incidentId } = req.params;
    const incident = await Incident.findById(incidentId);
    if (!incident) throw new NotFoundError('Incident not found');

    let evidence = await EvidenceRecording.find({ incidentId }).sort({ createdAt: -1 });

    if (req.responderTier && req.responderTier > 1) {
      evidence = evidence.map(e => {
        const obj = e.toObject();
        delete obj.storageUrl;
        return obj;
      });
    }

    return sendSuccess(res, { evidence }, 'Evidence list retrieved');
  } catch (error) {
    next(error);
  }
};

exports.downloadEvidence = async (req, res, next) => {
  try {
    if (!req.responderTier || req.responderTier !== 1) {
      throw new ForbiddenError('Tier 1 access required for evidence download');
    }

    const evidence = await EvidenceRecording.findById(req.params.id);
    if (!evidence) throw new NotFoundError('Evidence not found');

    return sendSuccess(res, { evidence }, 'Evidence retrieved');
  } catch (error) {
    next(error);
  }
};
