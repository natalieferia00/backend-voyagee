const express = require('express');
const router = express.Router();
const hotelController = require('../controllers/hotelController');
const auth = require('../middleware/auth');

// ✅ CORRECTO: Solo usar '/'
router.get('/', auth, hotelController.getHotels);
router.post('/', auth, hotelController.saveHotel);
router.delete('/:id', auth, hotelController.deleteHotel);

module.exports = router;