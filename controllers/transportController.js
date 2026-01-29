const Transport = require('../models/Transport');

exports.getTransports = async (req, res) => {
    try {
        const transports = await Transport.find({ userId: req.usuario.id }).sort({ createdAt: -1 });
        res.json(transports);
    } catch (error) {
        res.status(500).send('Error al obtener transportes');
    }
};

exports.saveTransport = async (req, res) => {
    try {
        const { _id, ...data } = req.body;
        let transport;
        if (_id) {
            transport = await Transport.findOneAndUpdate(
                { _id, userId: req.usuario.id },
                { $set: data },
                { new: true }
            );
        } else {
            transport = new Transport({ ...data, userId: req.usuario.id });
            await transport.save();
        }
        res.json(transport);
    } catch (error) {
        res.status(500).json({ msg: 'Error al guardar transporte' });
    }
};

exports.deleteTransport = async (req, res) => {
    try {
        await Transport.findOneAndDelete({ _id: req.params.id, userId: req.usuario.id });
        res.json({ msg: 'Transporte eliminado' });
    } catch (error) {
        res.status(500).send('Error al eliminar');
    }
};