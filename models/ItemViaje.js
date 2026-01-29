const mongoose = require('mongoose');

const ItemViajeSchema = new mongoose.Schema({
    name: { type: String, required: true },
    size: { type: String }, // Cantidad (ej: "3 pares")
    type: { type: String }, // Nota o Categoría
    completado: { type: Boolean, default: false } // Para el checkbox
}, { timestamps: true });

module.exports = mongoose.model('ItemViaje', ItemViajeSchema);