const DeviceToken = require('../models/DeviceToken');
const logger = require('../utils/logger');

let firebaseApp = null;
const getFirebaseApp = () => {
  if (firebaseApp) return firebaseApp;
  if (!process.env.FIREBASE_SERVICE_ACCOUNT_PATH && !process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
    return null;
  }
  try {
    const admin = require('firebase-admin');
    if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
      firebaseApp = admin.initializeApp({
        credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON)),
      });
    } else {
      firebaseApp = admin.initializeApp({
        credential: admin.credential.applicationDefault(),
      });
    }
    logger.info('Firebase initialized for push notifications');
    return firebaseApp;
  } catch (error) {
    logger.error('Failed to initialize Firebase', { error: error.message });
    return null;
  }
};

const sendPushNotification = async (pushToken, title, body, data = {}) => {
  const app = getFirebaseApp();
  if (!app) {
    logger.warn('Firebase not configured — push not sent', { title, body: body.substring(0, 50) });
    return { success: false, reason: 'Firebase not configured' };
  }

  try {
    const admin = require('firebase-admin');
    const message = {
      token: pushToken,
      notification: { title, body },
      data: Object.fromEntries(Object.entries(data).map(([k, v]) => [k, String(v)])),
      apns: { payload: { aps: { sound: 'default', badge: 1 } } },
      android: { priority: 'high' },
    };

    const response = await admin.messaging().send(message);
    logger.info('Push notification sent', { token: pushToken.substring(0, 16), response });
    return { success: true, messageId: response };
  } catch (error) {
    logger.error('Failed to send push notification', { token: pushToken.substring(0, 16), error: error.message });
    if (error.code === 'messaging/registration-token-not-registered') {
      await DeviceToken.deleteOne({ pushToken });
      logger.info('Removed stale device token', { token: pushToken.substring(0, 16) });
    }
    return { success: false, reason: error.message };
  }
};

const notifyUser = async (userId, title, body, data = {}) => {
  const devices = await DeviceToken.find({ userId });
  if (devices.length === 0) {
    logger.warn('No devices registered for user', { userId });
    return { success: false, reason: 'No devices' };
  }

  const results = await Promise.allSettled(
    devices.map(d => sendPushNotification(d.pushToken, title, body, data))
  );

  const succeeded = results.filter(r => r.status === 'fulfilled' && r.value.success).length;
  logger.info('Push notifications sent', { userId, total: devices.length, succeeded });

  return { success: succeeded > 0, sent: succeeded, total: devices.length };
};

const registerDevice = async (userId, pushToken, deviceType) => {
  const existing = await DeviceToken.findOne({ pushToken });
  if (existing) {
    if (existing.userId.toString() !== userId.toString()) {
      existing.userId = userId;
      await existing.save();
    }
    return existing;
  }

  return DeviceToken.create({ userId, pushToken, deviceType });
};

const unregisterDevice = async (pushToken) => {
  return DeviceToken.deleteOne({ pushToken });
};

const getUserDevices = async (userId) => {
  return DeviceToken.find({ userId });
};

module.exports = { registerDevice, unregisterDevice, getUserDevices, sendPushNotification, notifyUser };
