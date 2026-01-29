const mongoose = require('mongoose');

const FlightSchema = mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    airline: { type: String, required: true },
    flightNumber: String,
    origin: String,
    destination: String,
    date: Date,
    price: { type: Number, default: 0 },
    status: { type: String, default: 'Visto' },
    bookingCode: String,
    hasLayovers: { type: Boolean, default: false },
    layoverCount: { type: Number, default: 0 },
    includesBaggage: { type: Boolean, default: false },
    url: String,
    description: String,
    registradoEnCalculadora: { type: Boolean, default: false },
    refGastoId: String
}, { timestamps: true });

module.exports = mongoose.model('Flight', FlightSchema);