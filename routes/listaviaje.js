const express = require('express');
const router = express.Router();
const ItemViaje = require('../models/ItemViaje');

// GET: Obtener todos los artículos
router.get('/', async (req, res) => {
    try {
        const items = await ItemViaje.find();
        res.json(items);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST: Crear nuevo artículo
router.post('/', async (req, res) => {
    try {
        const nuevoItem = new ItemViaje(req.body);
        await nuevoItem.save();
        res.status(201).json(nuevoItem);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// PUT: Actualizar artículo (Nombre, cantidad o estado del checkbox)
router.put('/:id', async (req, res) => {
    try {
        const itemActualizado = await ItemViaje.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true }
        );
        res.json(itemActualizado);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// DELETE: Eliminar artículo
router.delete('/:id', async (req, res) => {
    try {
        await ItemViaje.findByIdAndDelete(req.params.id);
        res.json({ message: 'Artículo eliminado' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;