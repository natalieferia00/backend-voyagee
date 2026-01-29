const mongoose = require('mongoose');

const DestinoRutaSchema = new mongoose.Schema({
    titulo: { type: String, required: true },
    descripcion: { type: String },
    fecha: { type: String, required: true },
    icon: { type: String, default: 'pi pi-map-marker' },
    color: { type: String, default: '#2196F3' }
}, { timestamps: true });

module.exports = mongoose.model('DestinoRuta', DestinoRutaSchema);