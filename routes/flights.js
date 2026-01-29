const express = require('express');
const router = express.Router();
const flightController = require('../controllers/flightController');
const auth = require('../middleware/auth');

// Definición de rutas protegidas con el middleware 'auth'
// Ahora req.usuario estará disponible en el controlador
router.get('/', auth, flightController.getFlights);
router.post('/', auth, flightController.saveFlight);
router.delete('/:id', auth, flightController.deleteFlight);

module.exports = router;