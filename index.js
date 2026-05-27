// index.js
require('dotenv').config();
const express = require('express');
const sequelize = require('./src/database/connection');
const seed = require('./src/database/seed');
const peliculasRouter = require('./src/routes/peliculas.routes');
const authRouter = require('./src/routes/auth.routes');

// Importar modelos para que Sequelize los registre antes de sync()
require('./src/models/Pelicula');
require('./src/models/User');

const app = express();
const PORT = process.env.PORT || 3000;

// ─── Middlewares ─────────────────────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ─── Rutas ───────────────────────────────────────────────────────────────────
app.use('/auth', authRouter);
app.use('/peliculas', peliculasRouter);

// Ruta raíz con info de la API
app.get('/', (req, res) => {
  res.json({
    nombre: '🎬 Películas de Acción API',
    version: '2.0.0',
    descripcion: 'API REST de películas de acción usando Express + Sequelize + PostgreSQL + JWT',
    autenticacion: {
      'POST   /auth/register': 'Registrar un nuevo usuario { username, email, password }',
      'POST   /auth/login':    'Iniciar sesión y obtener token JWT { email, password }',
      'GET    /auth/perfil':   '🔒 Ver perfil del usuario autenticado',
    },
    endpoints: {
      'GET    /peliculas':     'Obtener todas las películas (filtros: ?year, ?min_rating, ?director, ?franchise)',
      'GET    /peliculas/:id': 'Obtener una película por ID',
      'POST   /peliculas':     '🔒 Crear una nueva película',
      'PUT    /peliculas/:id': '🔒 Actualizar una película por ID',
      'DELETE /peliculas/:id': '🔒 Eliminar una película por ID',
    },
    nota: '🔒 = Requiere header: Authorization: Bearer <token>',
  });
});

// Ruta 404 para endpoints no encontrados
app.use((req, res) => {
  res.status(404).json({ error: `Ruta '${req.originalUrl}' no encontrada.` });
});

// ─── Inicializar DB y arrancar servidor ──────────────────────────────────────
const start = async () => {
  try {
    // Sincronizar modelos con la base de datos (crea las tablas si no existen)
    await sequelize.sync();
    console.log('✅ Base de datos sincronizada con Sequelize.');

    // Insertar datos iniciales si la tabla está vacía
    await seed();

    app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
      console.log(`🔐 Auth endpoints en http://localhost:${PORT}/auth`);
      console.log(`📋 Películas endpoints en http://localhost:${PORT}/peliculas`);
    });
  } catch (error) {
    console.error('❌ Error al iniciar la aplicación:', error);
    process.exit(1);
  }
};

start();
