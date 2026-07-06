const mongoose = require('mongoose');

const responderAssignmentSchema = new mongoose.Schema({
  incidentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Incident', required: true },
  responderId: { type: mongoose.Schema.Types.ObjectId, ref: 'ResponderProfile', required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['dispatched', 'en-route', 'arrived', 'resolved', 'rejected'], default: 'dispatched' },
  acceptedAt: { type: Date },
  arrivedAt: { type: Date },
  resolvedAt: { type: Date },
  rejectedAt: { type: Date },
}, { timestamps: true });

responderAssignmentSchema.index({ incidentId: 1 });
responderAssignmentSchema.index({ responderId: 1, status: 1 });

module.exports = mongoose.model('ResponderAssignment', responderAssignmentSchema);
