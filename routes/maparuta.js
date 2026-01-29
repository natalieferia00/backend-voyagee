const express = require('express');
const router = express.Router();
const DestinoRuta = require('../models/DestinoRuta');

// GET: Obtener todos los destinos ordenados por fecha
router.get('/', async (req, res) => {
    try {
        const destinos = await DestinoRuta.find().sort({ fecha: 1 });
        res.json(destinos);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST: Guardar un nuevo destino
router.post('/', async (req, res) => {
    const destino = new DestinoRuta(req.body);
    try {
        const nuevoDestino = await destino.save();
        res.status(201).json(nuevoDestino);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE: Eliminar un destino por ID
router.delete('/:id', async (req, res) => {
    try {
        await DestinoRuta.findByIdAndDelete(req.params.id);
        res.json({ message: 'Destino eliminado correctamente' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;