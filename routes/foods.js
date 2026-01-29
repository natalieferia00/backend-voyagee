const express = require('express');
const router = express.Router();
const foodController = require('../controllers/foodController');
const auth = require('../middleware/auth');

router.get('/', auth, foodController.getFoods);
router.post('/', auth, foodController.saveFood);
router.delete('/:id', auth, foodController.deleteFood);

module.exports = router;