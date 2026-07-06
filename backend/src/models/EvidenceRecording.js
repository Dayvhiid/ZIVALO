const mongoose = require('mongoose');

const evidenceRecordingSchema = new mongoose.Schema({
  incidentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Incident', required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['video_front', 'video_rear', 'audio'], required: true },
  encryptionHash: { type: String },
  storageUrl: { type: String },
  fileSize: { type: Number },
  mimeType: { type: String },
}, { timestamps: true });

evidenceRecordingSchema.index({ incidentId: 1 });

module.exports = mongoose.model('EvidenceRecording', evidenceRecordingSchema);
