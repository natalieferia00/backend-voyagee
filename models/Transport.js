const mongoose = require('mongoose');

const TransportSchema = mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    origen: { type: String, required: true },
    destino: { type: String, required: true },
    medioTransporte: { type: String, default: 'Terrestre' },
    estado: { type: String, default: 'pendiente' },
    costo: { type: Number, default: 0 },
    urlProveedor: { type: String },
    descripcion: { type: String },
    registradoEnCalculadora: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Transport', TransportSchema);