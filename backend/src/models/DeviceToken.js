const mongoose = require('mongoose');

const deviceTokenSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  pushToken: { type: String, required: true },
  deviceType: { type: String, enum: ['ios', 'android', 'web'], required: true },
}, { timestamps: true });

deviceTokenSchema.index({ userId: 1 });
deviceTokenSchema.index({ pushToken: 1 }, { unique: true });

module.exports = mongoose.model('DeviceToken', deviceTokenSchema);
