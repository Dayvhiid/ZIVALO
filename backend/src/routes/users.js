const router = require('express').Router();
const userController = require('../controllers/userController');
const { auth } = require('../middleware/auth');

router.get('/me', auth, userController.getProfile);
router.put('/me', auth, userController.updateProfile);
router.delete('/me', auth, userController.deleteAccount);
router.get('/:userId', auth, userController.getUserById);

module.exports = router;
