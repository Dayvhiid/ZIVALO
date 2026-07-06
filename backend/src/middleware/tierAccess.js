const ResponderProfile = require('../models/ResponderProfile');
const { ForbiddenError } = require('../utils/errors');

const requireResponder = async (req, res, next) => {
  try {
    const responder = await ResponderProfile.findOne({ userId: req.userId });
    if (!responder || responder.verificationStatus !== 'verified') {
      throw new ForbiddenError('Verified responder access required');
    }
    req.responder = responder;
    req.responderTier = responder.trustTier;
    next();
  } catch (error) {
    next(error);
  }
};

const requireTier = (...tiers) => {
  return (req, res, next) => {
    if (!req.responderTier || !tiers.includes(req.responderTier)) {
      return next(new ForbiddenError('Insufficient trust tier for this resource'));
    }
    next();
  };
};

module.exports = { requireResponder, requireTier };
