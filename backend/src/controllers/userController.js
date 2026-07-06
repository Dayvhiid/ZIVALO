const User = require('../models/User');
const { sendSuccess } = require('../utils/response');
const { NotFoundError } = require('../utils/errors');

exports.getProfile = async (req, res, next) => {
  try {
    return sendSuccess(res, { user: req.user }, 'Profile retrieved');
  } catch (error) {
    next(error);
  }
};

exports.updateProfile = async (req, res, next) => {
  try {
    const allowedFields = ['fullName', 'address', 'landmark'];
    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    const user = await User.findByIdAndUpdate(req.userId, updates, { new: true, runValidators: true });
    if (!user) throw new NotFoundError('User not found');

    return sendSuccess(res, { user }, 'Profile updated');
  } catch (error) {
    next(error);
  }
};

exports.deleteAccount = async (req, res, next) => {
  try {
    await User.findByIdAndDelete(req.userId);
    return sendSuccess(res, null, 'Account deleted');
  } catch (error) {
    next(error);
  }
};

exports.getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user) throw new NotFoundError('User not found');
    return sendSuccess(res, { user }, 'User retrieved');
  } catch (error) {
    next(error);
  }
};
