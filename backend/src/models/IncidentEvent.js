const mongoose = require('mongoose');

const incidentEventSchema = new mongoose.Schema({
  incidentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Incident', required: true },
  eventType: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String },
  status: { type: String, enum: ['done', 'pending', 'error'], default: 'done' },
  metadata: { type: mongoose.Schema.Types.Mixed },
  timestamp: { type: Date, default: Date.now },
});

incidentEventSchema.index({ incidentId: 1, timestamp: 1 });

module.exports = mongoose.model('IncidentEvent', incidentEventSchema);
