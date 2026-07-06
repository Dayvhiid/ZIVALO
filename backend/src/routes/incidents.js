const router = require('express').Router();
const incidentController = require('../controllers/incidentController');
const { auth, optionalAuth } = require('../middleware/auth');
const { requireResponder } = require('../middleware/tierAccess');
const { validate } = require('../middleware/validate');
const { createIncidentSchema } = require('../utils/validation');
const { sosLimiter } = require('../middleware/rateLimiter');

router.post('/', auth, sosLimiter, validate(createIncidentSchema), incidentController.createIncident);
router.get('/:id', optionalAuth, incidentController.getIncident);
router.put('/:id/resolve', auth, incidentController.resolveIncident);
router.put('/:id/panic-lock', auth, incidentController.panicLock);
router.get('/:id/events', auth, incidentController.getIncidentEvents);

module.exports = router;
