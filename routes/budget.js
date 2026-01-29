const express = require('express');
const router = express.Router();
const { Destino, GlobalConfig } = require('../models/Budget');

router.get('/data', async (req, res) => {
    const destinos = await Destino.find();
    const config = await GlobalConfig.findOne();
    res.json({ destinos, globalBudget: config ? config.amount : 0 });
});

router.post('/global', async (req, res) => {
    await GlobalConfig.findOneAndUpdate({}, { amount: req.body.amount }, { upsert: true });
    res.json({ ok: true });
});

router.post('/destino', async (req, res) => {
    const { _id, nombre, gastos } = req.body;
    if (_id) await Destino.findByIdAndUpdate(_id, { nombre, gastos });
    else await new Destino({ nombre, gastos }).save();
    res.json({ ok: true });
});

router.delete('/destino/:id', async (req, res) => {
    await Destino.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
});

module.exports = router;