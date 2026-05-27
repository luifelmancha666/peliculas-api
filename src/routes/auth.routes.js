// src/routes/auth.routes.js
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { JWT_SECRET } = require('../middlewares/auth.middleware');

const router = express.Router();

// ─── POST /auth/register ─────────────────────────────────────────────────────
/**
 * Registra un nuevo usuario.
 * Body: { username, email, password }
 */
router.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Validar campos requeridos
    if (!username || !email || !password) {
      return res.status(400).json({
        error: 'Los campos username, email y password son obligatorios.',
      });
    }

    // Validar longitud mínima de contraseña
    if (password.length < 6) {
      return res.status(400).json({
        error: 'La contraseña debe tener al menos 6 caracteres.',
      });
    }

    // Hashear la contraseña antes de guardar
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      username,
      email,
      password: hashedPassword,
    });

    return res.status(201).json({
      mensaje: 'Usuario registrado exitosamente.',
      usuario: {
        id: newUser.id,
        username: newUser.username,
        email: newUser.email,
      },
    });
  } catch (error) {
    // Errores de validación de Sequelize
    if (error.name === 'SequelizeValidationError' || error.name === 'SequelizeUniqueConstraintError') {
      const mensajes = error.errors.map((e) => e.message);
      return res.status(400).json({ error: mensajes.join(' | ') });
    }
    console.error('Error en /auth/register:', error);
    return res.status(500).json({ error: 'Error interno del servidor.' });
  }
});

// ─── POST /auth/login ────────────────────────────────────────────────────────
/**
 * Inicia sesión y devuelve un JWT.
 * Body: { email, password }
 */
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validar campos requeridos
    if (!email || !password) {
      return res.status(400).json({
        error: 'Los campos email y password son obligatorios.',
      });
    }

    // Buscar usuario por email
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({ error: 'Credenciales inválidas.' });
    }

    // Verificar contraseña
    const passwordValida = await bcrypt.compare(password, user.password);
    if (!passwordValida) {
      return res.status(401).json({ error: 'Credenciales inválidas.' });
    }

    // Generar JWT con expiración de 2 horas
    const token = jwt.sign(
      {
        id: user.id,
        username: user.username,
        email: user.email,
      },
      JWT_SECRET,
      { expiresIn: '2h' }
    );

    return res.status(200).json({
      mensaje: 'Inicio de sesión exitoso.',
      token,
      usuario: {
        id: user.id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    console.error('Error en /auth/login:', error);
    return res.status(500).json({ error: 'Error interno del servidor.' });
  }
});

// ─── GET /auth/perfil ────────────────────────────────────────────────────────
/**
 * Devuelve el perfil del usuario autenticado (ruta protegida de ejemplo).
 * Requiere: Authorization: Bearer <token>
 */
const { verifyToken } = require('../middlewares/auth.middleware');

router.get('/perfil', verifyToken, (req, res) => {
  return res.status(200).json({
    mensaje: 'Perfil del usuario autenticado.',
    usuario: req.user,
  });
});

module.exports = router;
