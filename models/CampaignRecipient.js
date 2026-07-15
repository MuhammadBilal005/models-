const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('./db');

class CampaignRecipient extends Model {}

CampaignRecipient.init({
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  campaignId: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  contactId: {
    type: DataTypes.UUID,
    allowNull: true,
  },
  phone: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  status: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'pending', // 'pending', 'sent', 'delivered', 'read', 'failed'
  },
  error: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  sentAt: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  deliveredAt: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  readAt: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  messageId: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  variables: {
    type: DataTypes.JSON,
    allowNull: true,
  }
}, {
  sequelize,
  modelName: 'CampaignRecipient',
  tableName: 'campaign_recipients',
  timestamps: true,
});

module.exports = CampaignRecipient;
