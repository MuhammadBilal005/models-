const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('./db');

class Message extends Model {}

Message.init({
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  conversationId: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'conversations',
      key: 'id',
    },
  },
  direction: {
    type: DataTypes.ENUM('inbound', 'outbound', 'system'),
    allowNull: false,
  },
  type: {
    type: DataTypes.STRING,
    allowNull: false, // text, template, image, document
  },
  content: {
    type: DataTypes.JSON,
    allowNull: true,
  },
  mediaUrl: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  transcription: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  status: {
    type: DataTypes.ENUM('sent', 'delivered', 'read', 'failed', 'received'),
    allowNull: false,
  },
  metaMessageId: {
    type: DataTypes.STRING,
    allowNull: true,
    unique: true,
  },
  contactId: {
    type: DataTypes.UUID,
    allowNull: true,
  },
  sentBy: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id',
    },
  },
  isBot: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false,
  }
}, {
  sequelize,
  modelName: 'Message',
  tableName: 'messages',
  timestamps: true,
});

module.exports = Message;
