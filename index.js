const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// 1. Middlewares - CONFIGURACIÓN DE CORS
app.use(cors({
    origin: '*', 
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    allowedHeaders: ['Content-Type', 'x-auth-token']
}));

app.use(express.json()); 

// 2. Rutas
app.use('/api/auth', require('./routes/auth'));
app.use('/api/flights', require('./routes/flights')); 
app.use('/api/hotels', require('./routes/hotels')); 
app.use('/api/transports', require('./routes/transports'));
app.use('/api/foods', require('./routes/foods'));
app.use('/api/activities', require('./routes/activities'));
app.use('/api/documents', require('./routes/documents'));
app.use('/api/budget', require('./routes/budget'));
app.use('/api/maparuta', require('./routes/maparuta'));
app.use('/api/listaviaje', require('./routes/listaviaje'));
app.use('/api/notifications', require('./routes/notifications'));
app.use('/api/user', require('./routes/user'));

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("  Servidor Voyagee conectado a MongoDB"))
    .catch(err => console.error("  Error de conexión:", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`  Corriendo en: http://localhost:${PORT}`));