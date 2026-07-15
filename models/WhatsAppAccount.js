const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('./db');

class WhatsAppAccount extends Model {}

WhatsAppAccount.init({
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  phoneNumberId: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  wabaId: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  accessToken: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  twilioAccountSid: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  twilioAuthToken: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  twilioPhoneNumber: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  phoneNumber: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
  isBotEnabled: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
  tenantId: {
    type: DataTypes.UUID,
    allowNull: true,
  },
  routingStrategy: {
    type: DataTypes.ENUM('round_robin', 'least_loaded'),
    defaultValue: 'least_loaded'
  }
}, {
  sequelize,
  modelName: 'WhatsAppAccount',
  tableName: 'whatsapp_accounts',
  timestamps: true,
});

module.exports = WhatsAppAccount;
