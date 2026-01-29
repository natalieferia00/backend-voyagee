const Flight = require('../models/Flight');

exports.getFlights = async (req, res) => {
    try {
        // Verificación de seguridad: si no hay usuario, no buscamos
        if (!req.usuario || !req.usuario.id) {
            return res.status(401).json({ msg: 'Usuario no autenticado' });
        }
        const flights = await Flight.find({ userId: req.usuario.id });
        res.json(flights);
    } catch (error) {
        console.error("❌ Error en getFlights:", error);
        res.status(500).send('Error al obtener vuelos');
    }
};

exports.saveFlight = async (req, res) => {
    try {
        const { _id, ...data } = req.body;
        
        // Verificación de seguridad
        if (!req.usuario || !req.usuario.id) {
            return res.status(401).json({ msg: 'Token no válido o expirado' });
        }

        let flight;
        // Si existe _id, es una actualización
        if (_id) {
            flight = await Flight.findByIdAndUpdate(
                _id, 
                { ...data, userId: req.usuario.id }, // Aseguramos que el userId no cambie
                { new: true }
            );
            
            if (!flight) {
                return res.status(404).json({ msg: 'Vuelo no encontrado' });
            }
        } else {
            // Si no existe _id, es una creación nueva
            flight = new Flight({ 
                ...data, 
                userId: req.usuario.id 
            });
            await flight.save();
        }

        res.json(flight);
    } catch (error) {
        // ESTO ES LO MÁS IMPORTANTE: Revisa tu terminal de VS Code para ver este mensaje
        console.error("🔥 ERROR AL GUARDAR VUELO:", error.message);
        res.status(500).json({ 
            msg: 'Error interno en el servidor al guardar', 
            error: error.message 
        });
    }
};

exports.deleteFlight = async (req, res) => {
    try {
        const flight = await Flight.findById(req.params.id);
        if (!flight) return res.status(404).json({ msg: 'Vuelo no encontrado' });

        await Flight.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Vuelo eliminado correctamente' });
    } catch (error) {
        console.error(" Error en deleteFlight:", error);
        res.status(500).send('Error al eliminar');
    }
};