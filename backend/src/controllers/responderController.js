const User = require('../models/User');
const ResponderProfile = require('../models/ResponderProfile');
const ResponderVerification = require('../models/ResponderVerification');
const { sendSuccess } = require('../utils/response');
const { NotFoundError } = require('../utils/errors');

exports.registerResponder = async (req, res, next) => {
  try {
    const existing = await ResponderProfile.findOne({ userId: req.userId });
    if (existing) {
      return sendSuccess(res, { responder: existing }, 'Responder registration already exists');
    }

    const user = await User.findByIdAndUpdate(req.userId, { role: 'responder' }, { new: true });

    const responder = await ResponderProfile.create({
      userId: req.userId,
      ...req.validatedBody,
    });

    await ResponderVerification.create({
      responderId: responder._id,
    });

    return sendSuccess(res, { responder, user }, 'Responder registration submitted', 201);
  } catch (error) {
    next(error);
  }
};

exports.verifyResponder = async (req, res, next) => {
  try {
    const responder = await ResponderProfile.findById(req.params.id);
    if (!responder) throw new NotFoundError('Responder not found');

    responder.verificationStatus = 'verified';
    if (req.body.trustTier) {
      responder.trustTier = req.body.trustTier;
    }
    await responder.save();

    await ResponderVerification.findOneAndUpdate(
      { responderId: responder._id },
      { verifiedBy: req.userId, verifiedAt: new Date() },
      { upsert: true }
    );

    return sendSuccess(res, { responder }, 'Responder verified');
  } catch (error) {
    next(error);
  }
};

exports.getResponderProfile = async (req, res, next) => {
  try {
    const responder = await ResponderProfile.findById(req.params.id).populate('userId', 'fullName email phone');
    if (!responder) throw new NotFoundError('Responder not found');
    return sendSuccess(res, { responder }, 'Responder profile retrieved');
  } catch (error) {
    next(error);
  }
};
