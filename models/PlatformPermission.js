const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('./db');

class PlatformPermission extends Model {}

PlatformPermission.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    key: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    category: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: 'PlatformPermission',
    tableName: 'platform_permissions',
    timestamps: true,
  }
);

module.exports = PlatformPermission;
