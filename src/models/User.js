// src/models/User.js
const { DataTypes } = require('sequelize');
const sequelize = require('../database/connection');

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  username: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: {
      msg: 'El nombre de usuario ya está en uso.',
    },
    validate: {
      notEmpty: { msg: 'El nombre de usuario no puede estar vacío.' },
      len: {
        args: [3, 50],
        msg: 'El nombre de usuario debe tener entre 3 y 50 caracteres.',
      },
    },
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: {
      msg: 'El correo electrónico ya está registrado.',
    },
    validate: {
      isEmail: { msg: 'Debe proporcionar un correo electrónico válido.' },
      notEmpty: { msg: 'El correo electrónico no puede estar vacío.' },
    },
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: { msg: 'La contraseña no puede estar vacía.' },
    },
  },
}, {
  tableName: 'users',
  timestamps: true,
});

module.exports = User;
