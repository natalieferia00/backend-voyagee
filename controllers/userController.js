const User = require('../models/User');
const bcrypt = require('bcryptjs');

// Obtener Perfil
exports.getProfile = async (req, res) => {
    try {
        // En un caso real, usarías req.user.id del token JWT
        const user = await User.findOne(); 
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener perfil" });
    }
};

// Actualizar Perfil y Preferencias
exports.updateProfile = async (req, res) => {
    try {
        const { nombre, email, moneda, fechaViaje } = req.body;
        const updatedUser = await User.findOneAndUpdate(
            {}, // Filtro (ajustar a ID de usuario logueado)
            { nombre, email, moneda, fechaViaje },
            { new: true }
        );
        res.json(updatedUser);
    } catch (error) {
        res.status(500).json({ message: "Error al actualizar" });
    }
};

// Cambiar Password (con encriptación)
exports.changePassword = async (req, res) => {
    try {
        const { password } = req.body;
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        
        await User.findOneAndUpdate({}, { password: hashedPassword });
        res.json({ message: "Contraseña actualizada con éxito" });
    } catch (error) {
        res.status(500).json({ message: "Error de seguridad" });
    }
};