const router = require('express').Router();
const responderController = require('../controllers/responderController');
const { auth } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const { responderRegistrationSchema } = require('../utils/validation');
const { responderRegistrationLimiter } = require('../middleware/rateLimiter');

router.post('/register', auth, responderRegistrationLimiter, validate(responderRegistrationSchema), responderController.registerResponder);
router.post('/:id/verify', auth, responderController.verifyResponder);
router.get('/:id', auth, responderController.getResponderProfile);

module.exports = router;
