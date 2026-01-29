const express = require('express');
const router = express.Router();
const Activity = require('../models/Activity');

// Obtener todas las actividades
router.get('/', async (req, res) => {
    try {
        const activities = await Activity.find().sort({ fecha: 1 });
        res.json(activities);
    } catch (err) {
        res.status(500).send('Error al obtener actividades');
    }
});

// Crear actividad
router.post('/', async (req, res) => {
    try {
        const newActivity = new Activity(req.body);
        const activity = await newActivity.save();
        res.json(activity);
    } catch (err) {
        res.status(500).send('Error al guardar actividad');
    }
});

// Actualizar actividad
router.put('/:id', async (req, res) => {
    try {
        const activity = await Activity.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(activity);
    } catch (err) {
        res.status(500).send('Error al actualizar');
    }
});

// Eliminar actividad
router.delete('/:id', async (req, res) => {
    try {
        await Activity.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Actividad eliminada' });
    } catch (err) {
        res.status(500).send('Error al eliminar');
    }
});

module.exports = router;