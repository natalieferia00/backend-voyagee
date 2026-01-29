const jwt = require('jsonwebtoken');

module.exports = function(req, res, next) {
    const token = req.header('x-auth-token');

    if (!token) {
        return res.status(401).json({ msg: 'No hay token, permiso no válido' });
    }

    try {
        // USAMOS JWT_SECRET que es como está en tu .env
        const cifrado = jwt.verify(token, process.env.JWT_SECRET);
        
        // El payload que creamos en el Login es { usuario: { id: ... } }
        req.usuario = cifrado.usuario; 
        next();
    } catch (error) {
        console.log("Token inválido:", error.message);
        res.status(401).json({ msg: 'Token no válido' });
    }
};