const mongoose = require('mongoose');

const medicalProfileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  age: { type: Number },
  bloodType: { type: String, enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] },
  conditions: { type: String, maxlength: 1000 },
  medications: { type: String, maxlength: 1000 },
}, { timestamps: true });

module.exports = mongoose.model('MedicalProfile', medicalProfileSchema);
