const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('./db');

class ImportLog extends Model {}

ImportLog.init({
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  status: {
    type: DataTypes.ENUM('pending', 'processing', 'completed', 'failed'),
    defaultValue: 'pending',
    allowNull: false,
  },
  fileName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  progress: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    allowNull: false,
  },
  recordsCount: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    allowNull: false,
  }
}, {
  sequelize,
  modelName: 'ImportLog',
  tableName: 'import_logs',
  timestamps: true,
});

module.exports = ImportLog;
