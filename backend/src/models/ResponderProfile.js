const mongoose = require('mongoose');

const responderProfileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  profession: { type: String, required: true },
  organization: { type: String, required: true },
  badgeNumber: { type: String, required: true },
  operatingRegion: { type: String, required: true },
  trustTier: { type: Number, enum: [1, 2, 3], default: 3 },
  verificationStatus: { type: String, enum: ['pending', 'verified', 'rejected'], default: 'pending' },
  isAvailable: { type: Boolean, default: true },
}, { timestamps: true });

responderProfileSchema.index({ verificationStatus: 1, isAvailable: 1 });

module.exports = mongoose.model('ResponderProfile', responderProfileSchema);
