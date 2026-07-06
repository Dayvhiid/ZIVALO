const router = require('express').Router();
const notificationService = require('../services/notificationService');
const { auth } = require('../middleware/auth');
const { sendSuccess } = require('../utils/response');

router.post('/register', auth, async (req, res, next) => {
  try {
    const { pushToken, deviceType } = req.body;
    const device = await notificationService.registerDevice(req.userId, pushToken, deviceType);
    return sendSuccess(res, { device }, 'Device registered for notifications', 201);
  } catch (error) {
    next(error);
  }
});

router.delete('/unregister', auth, async (req, res, next) => {
  try {
    await notificationService.unregisterDevice(req.body.pushToken);
    return sendSuccess(res, null, 'Device unregistered');
  } catch (error) {
    next(error);
  }
});

module.exports = router;
