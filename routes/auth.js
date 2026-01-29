const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
// CAMBIO AQUÍ: El nombre del archivo debe coincidir con tu carpeta middleware
const auth = require('../middleware/auth'); 

router.post('/register', authController.registrar);
router.post('/login', authController.login);
router.put('/update-profile', auth, authController.actualizarPerfil);

module.exports = router;