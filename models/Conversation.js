const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('./db');

class Conversation extends Model {}

Conversation.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
    },
    customerPhone: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    customerName: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    platform: {
      type: DataTypes.ENUM('whatsapp', 'facebook', 'instagram', 'x'),
      allowNull: false,
      defaultValue: 'whatsapp',
    },
    status: {
      type: DataTypes.ENUM('open', 'closed', 'pending'),
      allowNull: false,
      defaultValue: 'open',
    },
    lastMessageAt: {
      type: DataTypes.DATE,
      allowNull: true,
      defaultValue: DataTypes.NOW,
    },
    assignedToId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'users',
        key: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL',
    },
    metadata: {
      type: DataTypes.JSONB,
      allowNull: true,
      defaultValue: {},
    },
    tenantId: {
      type: DataTypes.UUID,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: 'Conversation',
    tableName: 'conversations',
    timestamps: true,
    indexes: [
      {
        name: 'Conversations_customer_phone_idx',
        fields: ['customerPhone'],
      },
      {
        name: 'Conversations_assigned_to_idx',
        fields: ['assignedToId'],
      },
    ],
  }
);

module.exports = Conversation;
