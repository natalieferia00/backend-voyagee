const Food = require('../models/Food');

exports.getFoods = async (req, res) => {
    try {
        const foods = await Food.find({ userId: req.usuario.id }).sort({ createdAt: -1 });
        res.json(foods);
    } catch (error) {
        res.status(500).send('Error al obtener registros de alimentación');
    }
};

exports.saveFood = async (req, res) => {
    try {
        const { _id, ...data } = req.body;
        let food;
        if (_id && _id.length > 10) {
            food = await Food.findOneAndUpdate(
                { _id, userId: req.usuario.id },
                { $set: data },
                { new: true }
            );
        } else {
            food = new Food({ ...data, userId: req.usuario.id });
            await food.save();
        }
        res.json(food);
    } catch (error) {
        res.status(500).json({ msg: 'Error al guardar el registro' });
    }
};

exports.deleteFood = async (req, res) => {
    try {
        await Food.findOneAndDelete({ _id: req.params.id, userId: req.usuario.id });
        res.json({ msg: 'Registro eliminado' });
    } catch (error) {
        res.status(500).send('Error al eliminar');
    }
};