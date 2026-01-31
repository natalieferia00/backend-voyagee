const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');

// GET /api/user/profile
router.get('/profile', auth, async (req, res) => {
    try {
        const user = await User.findById(req.usuario.id).select('-password');
        if (!user) return res.status(404).json({ msg: 'Usuario no encontrado' });
        res.json(user);
    } catch (err) {
        res.status(500).send('Error de servidor');
    }
});

// PUT /api/user/profile (Para la sincronización de widgets)
router.put('/profile', auth, async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.usuario.id,
            { $set: req.body },
            { new: true }
        ).select('-password');
        res.json(user);
    } catch (err) {
        res.status(500).send('Error al actualizar');
    }
});

module.exports = router; // <-- Si falta esto, el 404 es inevitable