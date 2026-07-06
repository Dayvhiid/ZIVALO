const mongoose = require('mongoose');

const incidentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['Active', 'Responding', 'Resolved'], default: 'Active' },
  triggerType: { type: String, enum: ['manual', 'shake', 'voice', 'fall'], required: true },
  latitude: { type: Number, required: true },
  longitude: { type: Number, required: true },
  locationName: { type: String },
  resolvedAt: { type: Date },
  panicLocked: { type: Boolean, default: false },
  panicLockedAt: { type: Date },
}, { timestamps: true });

incidentSchema.index({ userId: 1, createdAt: -1 });
incidentSchema.index({ status: 1, latitude: 1, longitude: 1 });

module.exports = mongoose.model('Incident', incidentSchema);
