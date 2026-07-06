const router = require('express').Router();
const safetySettingsController = require('../controllers/safetySettingsController');
const { auth } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const { safetySettingsSchema } = require('../utils/validation');

router.get('/', auth, safetySettingsController.getSettings);
router.put('/', auth, validate(safetySettingsSchema), safetySettingsController.updateSettings);

module.exports = router;
