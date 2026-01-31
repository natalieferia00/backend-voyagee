const Notification = require('../models/Notification');

exports.getNotifications = async (req, res) => {
    try {
        const notifications = await Notification.find().sort({ fecha: 1 });
        res.json(notifications);
    } catch (err) {
        res.status(500).send('Error en el servidor');
    }
};

exports.createNotification = async (req, res) => {
    try {
        const newNotification = new Notification(req.body);
        await newNotification.save();
        res.json(newNotification);
    } catch (err) {
        res.status(500).send('Error al crear notificación');
    }
};

exports.updateNotification = async (req, res) => {
    try {
        const updated = await Notification.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updated);
    } catch (err) {
        res.status(500).send('Error al actualizar');
    }
};

exports.deleteNotification = async (req, res) => {
    try {
        await Notification.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Notificación eliminada' });
    } catch (err) {
        res.status(500).send('Error al eliminar');
    }
};