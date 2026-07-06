const router = require('express').Router();
const evidenceController = require('../controllers/evidenceController');
const { auth } = require('../middleware/auth');
const { requireResponder } = require('../middleware/tierAccess');

router.post('/', auth, evidenceController.uploadEvidence);
router.get('/:incidentId', auth, requireResponder, evidenceController.listEvidence);
router.get('/:id/download', auth, requireResponder, evidenceController.downloadEvidence);

module.exports = router;
