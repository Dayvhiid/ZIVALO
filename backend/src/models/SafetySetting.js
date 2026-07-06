const mongoose = require('mongoose');

const safetySettingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  shakeEnabled: { type: Boolean, default: false },
  voiceEnabled: { type: Boolean, default: false },
  aiFallEnabled: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('SafetySetting', safetySettingSchema);
