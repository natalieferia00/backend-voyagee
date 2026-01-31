const mongoose = require('mongoose');

const NotificationSchema = new mongoose.Schema({
    fecha: { type: Date, required: true },
    hora: { type: String, required: true },
    descripcion: { type: String, required: true },
    estado: { 
        type: String, 
        enum: ['Activa', 'Pendiente', 'Expirada'], 
        default: 'Pendiente' 
    },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } // Opcional, si tienes auth
}, { timestamps: true });

module.exports = mongoose.model('Notification', NotificationSchema);