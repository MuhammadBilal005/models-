const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('./db');

class PlatformSetting extends Model {}

PlatformSetting.init(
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
    value: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: 'PlatformSetting',
    tableName: 'platform_settings',
    timestamps: true,
  }
);

module.exports = PlatformSetting;
