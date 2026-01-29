const Hotel = require('../models/Hotel');

exports.getHotels = async (req, res) => {
    try {
        // Solo traemos los hoteles del usuario autenticado (req.usuario.id viene del middleware auth)
        const hotels = await Hotel.find({ userId: req.usuario.id }).sort({ createdAt: -1 });
        res.json(hotels);
    } catch (error) {
        res.status(500).send('Error al obtener los alojamientos');
    }
};

exports.saveHotel = async (req, res) => {
    try {
        const { _id, ...data } = req.body;
        let hotel;

        if (_id && _id.length > 10) { // Si viene un ID largo de Mongo, es edición
            hotel = await Hotel.findOneAndUpdate(
                { _id, userId: req.usuario.id },
                { $set: data },
                { new: true }
            );
        } else { // Si no, es creación
            hotel = new Hotel({
                ...data,
                userId: req.usuario.id
            });
            await hotel.save();
        }
        res.json(hotel);
    } catch (error) {
        res.status(500).json({ msg: 'Error al procesar la solicitud', error: error.message });
    }
};

exports.deleteHotel = async (req, res) => {
    try {
        const hotel = await Hotel.findById(req.params.id);
        if (!hotel || hotel.userId.toString() !== req.usuario.id) {
            return res.status(404).json({ msg: 'Alojamiento no encontrado' });
        }
        await Hotel.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Alojamiento eliminado' });
    } catch (error) {
        res.status(500).send('Error al eliminar');
    }
};