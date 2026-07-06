const SafetySetting = require('../models/SafetySetting');
const { sendSuccess } = require('../utils/response');

exports.getSettings = async (req, res, next) => {
  try {
    let settings = await SafetySetting.findOne({ userId: req.userId });
    if (!settings) {
      settings = await SafetySetting.create({ userId: req.userId });
    }
    return sendSuccess(res, { safetySettings: settings }, 'Safety settings retrieved');
  } catch (error) {
    next(error);
  }
};

exports.updateSettings = async (req, res, next) => {
  try {
    const settings = await SafetySetting.findOneAndUpdate(
      { userId: req.userId },
      { $set: req.validatedBody },
      { new: true, upsert: true }
    );
    return sendSuccess(res, { safetySettings: settings }, 'Safety settings updated');
  } catch (error) {
    next(error);
  }
};
