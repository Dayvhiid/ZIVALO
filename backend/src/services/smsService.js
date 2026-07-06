const logger = require('../utils/logger');

const twilioClient = () => {
  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  if (!accountSid || !authToken) return null;
  try {
    const twilio = require('twilio');
    return twilio(accountSid, authToken);
  } catch {
    return null;
  }
};

const sendSMS = async (to, message) => {
  const client = twilioClient();
  if (!client) {
    logger.warn('Twilio not configured — SMS not sent', { to, message: message.substring(0, 50) });
    return { success: false, reason: 'Twilio not configured' };
  }

  const from = process.env.TWILIO_PHONE_NUMBER;
  if (!from) {
    logger.warn('TWILIO_PHONE_NUMBER not set — SMS not sent');
    return { success: false, reason: 'Sender number not configured' };
  }

  try {
    const result = await client.messages.create({ to, from, body: message });
    logger.info('SMS sent', { to, sid: result.sid });
    return { success: true, sid: result.sid };
  } catch (error) {
    logger.error('Failed to send SMS', { to, error: error.message });
    return { success: false, reason: error.message };
  }
};

const sendSOSAlert = async (phone, userName, locationName, latitude, longitude) => {
  const mapsLink = `https://maps.google.com/?q=${latitude},${longitude}`;
  const message = `🚨 ZIVALO SOS ALERT — ${userName} needs help! Location: ${locationName || 'Unknown'}. Maps: ${mapsLink}`;
  return sendSMS(phone, message);
};

module.exports = { sendSMS, sendSOSAlert };
