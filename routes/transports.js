const express = require('express');
const router = express.Router();
const transportController = require('../controllers/transportController');
const auth = require('../middleware/auth');

router.get('/', auth, transportController.getTransports);
router.post('/', auth, transportController.saveTransport);
router.delete('/:id', auth, transportController.deleteTransport);

module.exports = router;