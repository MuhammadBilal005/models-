const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('./db');

class Campaign extends Model {}

Campaign.init({
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  type: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'WhatsApp',
  },
  campaignType: {
    type: DataTypes.STRING, // 'Template' or 'Message'
    allowNull: false,
    defaultValue: 'Template',
  },
  messageText: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  templateId: {
    type: DataTypes.UUID,
    allowNull: true,
  },
  relationType: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'All', // 'Lead', 'Customer', 'Guest', 'All'
  },
  status: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'draft', // 'draft', 'scheduled', 'sending', 'completed', 'failed', 'paused'
  },
  scheduledAt: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  variables: {
    type: DataTypes.JSON,
    allowNull: true,
  },
  tenantId: {
    type: DataTypes.UUID,
    allowNull: true,
  }
}, {
  sequelize,
  modelName: 'Campaign',
  tableName: 'campaigns',
  timestamps: true,
});

module.exports = Campaign;
