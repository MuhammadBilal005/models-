const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('./db');

class TenantSetting extends Model {}

TenantSetting.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    tenantId: {
      type: DataTypes.UUID,
      allowNull: false,
      unique: true,
    },
    timezone: {
      type: DataTypes.STRING,
      defaultValue: 'UTC',
    },
    dateFormat: {
      type: DataTypes.STRING,
      defaultValue: 'Y-m-d',
    },
    timeFormat: {
      type: DataTypes.STRING,
      defaultValue: '12 Hours',
    },
    defaultLanguage: {
      type: DataTypes.STRING,
      defaultValue: 'English',
    },
    enableVerboseLogs: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    autoSyncTemplates: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    messageRoutingPriority: {
      type: DataTypes.STRING,
      defaultValue: 'bot_flow,ai_bot,human_agent',
    },
    notificationSound: {
      type: DataTypes.STRING,
      defaultValue: '/notificacion.mp3',
    },
  },
  {
    sequelize,
    modelName: 'TenantSetting',
    tableName: 'tenant_settings',
    timestamps: true,
  }
);

module.exports = TenantSetting;
