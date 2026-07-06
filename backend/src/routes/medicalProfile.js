const router = require('express').Router();
const medicalController = require('../controllers/medicalController');
const { auth } = require('../middleware/auth');
const { requireResponder } = require('../middleware/tierAccess');
const { validate } = require('../middleware/validate');
const { medicalProfileSchema } = require('../utils/validation');

router.get('/', auth, medicalController.getMedicalProfile);
router.put('/', auth, validate(medicalProfileSchema), medicalController.upsertMedicalProfile);
router.get('/:userId', auth, requireResponder, medicalController.getMedicalProfileByUserId);

module.exports = router;
