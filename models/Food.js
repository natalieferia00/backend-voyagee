const mongoose = require('mongoose');

const FoodSchema = mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    nombre: { type: String, required: true },
    categoria: { type: String, default: 'Restaurante' },
    rating: { type: Number, default: 0 },
    costoEstimado: { type: Number, default: 0 },
    description: { type: String },
    url: { type: String },
    estado: { type: String, default: 'Visto' },
    registradoEnCalculadora: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Food', FoodSchema);