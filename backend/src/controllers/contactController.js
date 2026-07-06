const EmergencyContact = require('../models/EmergencyContact');
const { sendSuccess } = require('../utils/response');
const { NotFoundError } = require('../utils/errors');

exports.listContacts = async (req, res, next) => {
  try {
    const contacts = await EmergencyContact.find({ userId: req.userId }).sort({ priority: 1 });
    return sendSuccess(res, { contacts }, 'Emergency contacts retrieved');
  } catch (error) {
    next(error);
  }
};

exports.addContact = async (req, res, next) => {
  try {
    const contactCount = await EmergencyContact.countDocuments({ userId: req.userId });
    if (contactCount >= 10) {
      return sendSuccess(res, null, 'Maximum 10 emergency contacts allowed');
    }

    const contact = await EmergencyContact.create({
      userId: req.userId,
      ...req.validatedBody,
      priority: contactCount,
    });

    return sendSuccess(res, { contact }, 'Emergency contact added', 201);
  } catch (error) {
    next(error);
  }
};

exports.updateContact = async (req, res, next) => {
  try {
    const contact = await EmergencyContact.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      req.body,
      { new: true, runValidators: true }
    );
    if (!contact) throw new NotFoundError('Contact not found');
    return sendSuccess(res, { contact }, 'Contact updated');
  } catch (error) {
    next(error);
  }
};

exports.deleteContact = async (req, res, next) => {
  try {
    const contact = await EmergencyContact.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    if (!contact) throw new NotFoundError('Contact not found');
    return sendSuccess(res, null, 'Contact removed');
  } catch (error) {
    next(error);
  }
};
