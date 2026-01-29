const mongoose = require('mongoose');
const DocumentSchema = new mongoose.Schema({
    nombre: String,
    entidad: String,
    url: String,
    descripcion: String,
    costo: { type: Number, default: 0 },
    reservadoComprado: { type: Boolean, default: false }
});
module.exports = mongoose.model('Document', DocumentSchema);