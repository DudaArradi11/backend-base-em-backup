const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Leitura = sequelize.define(
  'leituras',
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },

    station_id: {
      type: DataTypes.STRING,
      allowNull: false
    },

    timestamp: {
      type: DataTypes.DATE,
      allowNull: false
    },

    temperature_c: {
      type: DataTypes.DOUBLE,
      allowNull: false
    },

    humidity_pct: {
      type: DataTypes.DOUBLE,
      allowNull: false
    }
  },
  {
    tableName: 'leituras',
    schema: 'public',
    timestamps: false
  }
);

module.exports = Leitura;