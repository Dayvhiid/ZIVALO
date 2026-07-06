const router = require('express').Router();
const contactController = require('../controllers/contactController');
const { auth } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const { contactSchema } = require('../utils/validation');

router.get('/', auth, contactController.listContacts);
router.post('/', auth, validate(contactSchema), contactController.addContact);
router.put('/:id', auth, contactController.updateContact);
router.delete('/:id', auth, contactController.deleteContact);

module.exports = router;
