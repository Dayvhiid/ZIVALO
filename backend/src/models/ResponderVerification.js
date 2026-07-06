const mongoose = require('mongoose');

const responderVerificationSchema = new mongoose.Schema({
  responderId: { type: mongoose.Schema.Types.ObjectId, ref: 'ResponderProfile', required: true },
  documentType: { type: String, default: 'service_id' },
  documentUrl: { type: String },
  verifiedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  verifiedAt: { type: Date },
  notes: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('ResponderVerification', responderVerificationSchema);
