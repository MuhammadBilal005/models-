const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('./db');

class Status extends Model {}

Status.init({
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  color: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: '#10B981',
  }
}, {
  sequelize,
  modelName: 'Status',
  tableName: 'statuses',
  timestamps: true,
});

module.exports = Status;
