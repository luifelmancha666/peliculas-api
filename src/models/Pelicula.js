// src/models/Pelicula.js
const { DataTypes } = require('sequelize');
const sequelize = require('../database/connection');

const Pelicula = sequelize.define('Pelicula', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: { msg: 'El título no puede estar vacío.' },
    },
  },
  year: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: { args: [1888], msg: 'El año debe ser mayor a 1888.' },
      max: { args: [2100], msg: 'El año no puede ser mayor a 2100.' },
    },
  },
  director: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: { msg: 'El director no puede estar vacío.' },
    },
  },
  rating: {
    type: DataTypes.FLOAT,
    allowNull: false,
    validate: {
      min: { args: [0], msg: 'El rating mínimo es 0.' },
      max: { args: [10], msg: 'El rating máximo es 10.' },
    },
  },
  duration: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: { args: [1], msg: 'La duración debe ser mayor a 0 minutos.' },
    },
  },
  protagonist: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: { msg: 'El protagonista no puede estar vacío.' },
    },
  },
  franchise: {
    type: DataTypes.STRING,
    allowNull: true,
    defaultValue: null,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
    defaultValue: null,
  },
}, {
  tableName: 'peliculas',
  timestamps: false,
});

module.exports = Pelicula;
