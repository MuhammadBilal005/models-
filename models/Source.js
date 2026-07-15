const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('./db');

class Source extends Model {}

Source.init({
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  }
}, {
  sequelize,
  modelName: 'Source',
  tableName: 'sources',
  timestamps: true,
});

module.exports = Source;
