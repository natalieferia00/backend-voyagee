const mongoose = require('mongoose');

const DestinoSchema = new mongoose.Schema({
    nombre: String,
    gastos: [{ categoria: String, descripcion: String, monto: Number }]
});

const GlobalConfigSchema = new mongoose.Schema({
    amount: { type: Number, default: 0 }
});

module.exports = {
    Destino: mongoose.model('Destino', DestinoSchema),
    GlobalConfig: mongoose.model('GlobalConfig', GlobalConfigSchema)
};