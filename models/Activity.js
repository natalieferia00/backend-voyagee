const mongoose = require('mongoose');

const ActivitySchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    destino: String,
    duracion: String,
    precio: { type: Number, default: 0 },
    estado: { type: String, default: 'Visto' },
    descripcion: String,
    valoracion: { type: Number, default: 0 },
    fecha: Date,
    registradoEnCalculadora: { type: Boolean, default: false },
    refGastoId: Number, // ID de referencia en el LocalStorage de la calculadora
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } // Si usas autenticación
}, { timestamps: true });

module.exports = mongoose.model('Activity', ActivitySchema);