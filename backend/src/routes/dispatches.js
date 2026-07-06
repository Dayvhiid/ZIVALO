const router = require('express').Router();
const dispatchController = require('../controllers/dispatchController');
const { auth } = require('../middleware/auth');
const { requireResponder } = require('../middleware/tierAccess');

router.get('/', auth, requireResponder, dispatchController.listDispatches);
router.post('/:id/accept', auth, requireResponder, dispatchController.acceptDispatch);
router.post('/:id/reject', auth, requireResponder, dispatchController.rejectDispatch);
router.put('/:id/arrived', auth, requireResponder, dispatchController.markArrived);
router.put('/:id/resolve', auth, requireResponder, dispatchController.markResolved);

module.exports = router;
