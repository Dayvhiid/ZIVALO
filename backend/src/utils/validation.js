const { z } = require('zod');

const registerSchema = z.object({
  fullName: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().min(8).max(20),
  password: z.string().min(8).regex(/^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])/, 'Password must contain at least one uppercase letter, one number, and one special character'),
});

const loginSchema = z.object({
  email: z.string().email().optional(),
  phone: z.string().optional(),
  password: z.string().min(1),
}).refine(data => data.email || data.phone, { message: 'Email or phone is required' });

const createIncidentSchema = z.object({
  triggerType: z.enum(['manual', 'shake', 'voice', 'fall']),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  locationName: z.string().optional(),
});

const medicalProfileSchema = z.object({
  age: z.number().int().min(0).max(150).optional(),
  bloodType: z.enum(['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']).optional(),
  conditions: z.string().max(1000).optional(),
  medications: z.string().max(1000).optional(),
});

const contactSchema = z.object({
  name: z.string().min(1).max(100),
  phone: z.string().min(8).max(20),
  relation: z.string().max(100).optional(),
});

const responderRegistrationSchema = z.object({
  profession: z.string().min(2).max(100),
  organization: z.string().min(2).max(200),
  badgeNumber: z.string().min(2).max(100),
  operatingRegion: z.string().min(2).max(200),
});

const safetySettingsSchema = z.object({
  shakeEnabled: z.boolean().optional(),
  voiceEnabled: z.boolean().optional(),
  aiFallEnabled: z.boolean().optional(),
});

module.exports = {
  registerSchema,
  loginSchema,
  createIncidentSchema,
  medicalProfileSchema,
  contactSchema,
  responderRegistrationSchema,
  safetySettingsSchema,
};
