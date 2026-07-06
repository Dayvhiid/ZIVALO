const MedicalProfile = require('../models/MedicalProfile');
const { sendSuccess } = require('../utils/response');
const { NotFoundError, ForbiddenError } = require('../utils/errors');

exports.getMedicalProfile = async (req, res, next) => {
  try {
    const profile = await MedicalProfile.findOne({ userId: req.userId });
    if (!profile) throw new NotFoundError('Medical profile not found');
    return sendSuccess(res, { medicalProfile: profile }, 'Medical profile retrieved');
  } catch (error) {
    next(error);
  }
};

exports.upsertMedicalProfile = async (req, res, next) => {
  try {
    const profile = await MedicalProfile.findOneAndUpdate(
      { userId: req.userId },
      { $set: req.validatedBody },
      { new: true, upsert: true, runValidators: true }
    );
    return sendSuccess(res, { medicalProfile: profile }, 'Medical profile saved');
  } catch (error) {
    next(error);
  }
};

exports.getMedicalProfileByUserId = async (req, res, next) => {
  try {
    if (!req.responderTier) throw new ForbiddenError('Responder access required');

    const profile = await MedicalProfile.findOne({ userId: req.params.userId });
    if (!profile) throw new NotFoundError('Medical profile not found');

    let data = profile.toObject();

    if (req.responderTier > 1) {
      data = { ...data };
      delete data.conditions;
      delete data.medications;
    }

    return sendSuccess(res, { medicalProfile: data }, 'Medical profile retrieved');
  } catch (error) {
    next(error);
  }
};
