const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// 1. REGISTRAR USUARIO
exports.registrar = async (req, res) => {
    try {
        const { email, password } = req.body;
        
        let usuario = await User.findOne({ email });
        if (usuario) return res.status(400).json({ msg: "El usuario ya existe" });

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        usuario = new User({ email, password: hashedPassword });
        await usuario.save();

        // Generar token inmediatamente al registrarse (opcional, pero recomendado)
        const payload = { usuario: { id: usuario._id } };

        jwt.sign(
            payload,
            process.env.JWT_SECRET || 'palabra_secreta',
            { expiresIn: '24h' },
            (err, token) => {
                if (err) throw err;
                res.status(201).json({ token, msg: "Usuario creado con éxito" });
            }
        );
    } catch (error) {
        console.error("Error en registro:", error);
        res.status(500).json({ msg: "Error en el servidor" });
    }
};

// 2. LOGIN DE USUARIO
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        
        const usuario = await User.findOne({ email });
        if (!usuario) return res.status(400).json({ msg: "Usuario no encontrado" });

        const isMatch = await bcrypt.compare(password, usuario.password);
        if (!isMatch) return res.status(400).json({ msg: "Contraseña incorrecta" });

        // ESTRUCTURA CLAVE: Debe ser { usuario: { id: ... } } para que el middleware lo lea bien
        const payload = {
            usuario: {
                id: usuario._id
            }
        };

        jwt.sign(
            payload,
            process.env.JWT_SECRET || 'palabra_secreta',
            { expiresIn: '24h' },
            (err, token) => {
                if (err) throw err;
                res.json({ 
                    token, 
                    usuario: { 
                        id: usuario._id,
                        email: usuario.email,
                        nombre: usuario.nombre 
                    } 
                });
            }
        );
    } catch (error) {
        console.error("Error en login:", error);
        res.status(500).json({ msg: "Error en el servidor" });
    }
};

// 3. ACTUALIZAR PERFIL (Sincronizado con widgets)
exports.actualizarPerfil = async (req, res) => {
    try {
        const { nombre, moneda, fechaViaje, presupuestoTotal } = req.body;
        
        // req.usuario.id viene del middleware auth.js
        const usuarioActualizado = await User.findByIdAndUpdate(
            req.usuario.id, 
            { $set: { nombre, moneda, fechaViaje, presupuestoTotal } },
            { new: true } 
        ).select('-password');

        if (!usuarioActualizado) {
            return res.status(404).json({ msg: "Usuario no encontrado" });
        }

        res.json(usuarioActualizado);
    } catch (error) {
        console.error("Error al actualizar perfil:", error);
        res.status(500).json({ msg: "Error al actualizar el perfil" });
    }
};