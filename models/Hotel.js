const mongoose = require('mongoose');

const HotelSchema = mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    nombre: { type: String, required: true },
    notas: { type: String },
    precioTotal: { type: Number, default: 0 },
    status: { type: String, default: 'Visto' },
    tipo: { type: String, default: 'Hotel' },
    url: { type: String },
    rating: { type: Number, default: 0 },
    registradoEnCalculadora: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Hotel', HotelSchema);