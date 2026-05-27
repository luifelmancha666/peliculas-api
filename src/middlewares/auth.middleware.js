// src/middlewares/auth.middleware.js
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'peliculas_api_secret_key_2024';

/**
 * Middleware de autenticación JWT.
 * Verifica que el request incluya un token válido en el header Authorization.
 * Formato esperado: Authorization: Bearer <token>
 */
const verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];

  if (!authHeader) {
    return res.status(401).json({
      error: 'Acceso denegado. No se proporcionó un token de autenticación.',
    });
  }

  // El header debe tener el formato "Bearer <token>"
  const parts = authHeader.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer') {
    return res.status(401).json({
      error: 'Formato de token inválido. Use: Authorization: Bearer <token>',
    });
  }

  const token = parts[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // Adjunta la info del usuario al request
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'El token ha expirado. Inicie sesión nuevamente.' });
    }
    return res.status(403).json({ error: 'Token inválido o malformado.' });
  }
};

module.exports = { verifyToken, JWT_SECRET };
