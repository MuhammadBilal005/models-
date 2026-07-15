const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('./db');

class ChatQueue extends Model {}

ChatQueue.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
    },
    conversationId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'conversations',
        key: 'id',
      },
    },
    platform: {
      type: DataTypes.ENUM('whatsapp', 'facebook', 'instagram', 'x'),
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM('pending', 'assigned', 'failed'),
      allowNull: false,
      defaultValue: 'pending',
    },
    priority: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    tenantId: {
      type: DataTypes.UUID,
      allowNull: true,
    },
    queuedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    assignedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    assignedToId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    metadata: {
      type: DataTypes.JSONB,
      allowNull: true,
      defaultValue: {},
    },
  },
  {
    sequelize,
    modelName: 'ChatQueue',
    tableName: 'chat_queues',
    timestamps: true,
    indexes: [
      {
        name: 'ChatQueue_status_idx',
        fields: ['status'],
      },
      {
        name: 'ChatQueue_priority_idx',
        fields: ['priority', 'queuedAt'],
      },
    ],
  }
);

module.exports = ChatQueue;
