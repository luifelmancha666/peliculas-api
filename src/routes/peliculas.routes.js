// src/routes/peliculas.routes.js
const { Router } = require('express');
const { Op } = require('sequelize');
const Pelicula = require('../models/Pelicula');
const { verifyToken } = require('../middlewares/auth.middleware');

const router = Router();

// ─── GET /peliculas ──────────────────────────────────────────────────────────
router.get('/', async (req, res) => {
  try {
    const { year, min_rating, director, franchise } = req.query;

    const where = {};

    if (year) {
      where.year = parseInt(year);
    }

    if (min_rating !== undefined) {
      where.rating = { [Op.gte]: parseFloat(min_rating) };
    }

    if (director) {
      where.director = { [Op.like]: `%${director}%` };
    }

    if (franchise) {
      where.franchise = { [Op.like]: `%${franchise}%` };
    }

    const peliculas = await Pelicula.findAll({
      where,
      order: [['rating', 'DESC']],
    });

    res.json({
      total: peliculas.length,
      data: peliculas,
    });
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener las películas.', detalle: error.message });
  }
});

// ─── GET /peliculas/:id ──────────────────────────────────────────────────────
// Obtiene una película por su ID
router.get('/:id', async (req, res) => {
  try {
    const pelicula = await Pelicula.findByPk(req.params.id);

    if (!pelicula) {
      return res.status(404).json({ error: `Película con id ${req.params.id} no encontrada.` });
    }

    res.json(pelicula);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener la película.', detalle: error.message });
  }
});

// ─── POST /peliculas ─────────────────────────────────────────────────────────
// Crea una nueva película (🔒 requiere autenticación)
// Body (JSON): { title, year, director, rating, duration, protagonist, franchise?, description? }
router.post('/', verifyToken, async (req, res) => {
  try {
    const { title, year, director, rating, duration, protagonist, franchise, description } = req.body;

    // Validación de campos requeridos
    if (!title || !year || !director || rating === undefined || !duration || !protagonist) {
      return res.status(400).json({
        error: 'Faltan campos requeridos.',
        requeridos: ['title', 'year', 'director', 'rating', 'duration', 'protagonist'],
      });
    }

    const nuevaPelicula = await Pelicula.create({
      title,
      year,
      director,
      rating,
      duration,
      protagonist,
      franchise: franchise || null,
      description: description || null,
    });

    res.status(201).json({
      mensaje: '✅ Película creada exitosamente.',
      data: nuevaPelicula,
    });
  } catch (error) {
    // Errores de validación de Sequelize
    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({
        error: 'Error de validación.',
        detalle: error.errors.map((e) => e.message),
      });
    }
    res.status(500).json({ error: 'Error al crear la película.', detalle: error.message });
  }
});

// ─── PUT /peliculas/:id ──────────────────────────────────────────────────────
// Actualiza una película existente por su ID (🔒 requiere autenticación)
// Body (JSON): cualquier campo a actualizar
router.put('/:id', verifyToken, async (req, res) => {
  try {
    const pelicula = await Pelicula.findByPk(req.params.id);

    if (!pelicula) {
      return res.status(404).json({ error: `Película con id ${req.params.id} no encontrada.` });
    }

    const { title, year, director, rating, duration, protagonist, franchise, description } = req.body;

    await pelicula.update({
      title:       title       ?? pelicula.title,
      year:        year        ?? pelicula.year,
      director:    director    ?? pelicula.director,
      rating:      rating      ?? pelicula.rating,
      duration:    duration    ?? pelicula.duration,
      protagonist: protagonist ?? pelicula.protagonist,
      franchise:   franchise   !== undefined ? franchise : pelicula.franchise,
      description: description !== undefined ? description : pelicula.description,
    });

    res.json({
      mensaje: '✅ Película actualizada exitosamente.',
      data: pelicula,
    });
  } catch (error) {
    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({
        error: 'Error de validación.',
        detalle: error.errors.map((e) => e.message),
      });
    }
    res.status(500).json({ error: 'Error al actualizar la película.', detalle: error.message });
  }
});

// ─── DELETE /peliculas/:id ───────────────────────────────────────────────────
// Elimina una película por su ID (🔒 requiere autenticación)
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const pelicula = await Pelicula.findByPk(req.params.id);

    if (!pelicula) {
      return res.status(404).json({ error: `Película con id ${req.params.id} no encontrada.` });
    }

    await pelicula.destroy();

    res.json({
      mensaje: `✅ Película "${pelicula.title}" eliminada exitosamente.`,
    });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar la película.', detalle: error.message });
  }
});

module.exports = router;
