const { Model, DataTypes } = require('sequelize');
const { sequelize } = require('./db');

class UserPinnedConversation extends Model {}

UserPinnedConversation.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    },
    conversationId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'conversations',
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    },
    tenantId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'tenants',
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    },
  },
  {
    sequelize,
    modelName: 'UserPinnedConversation',
    tableName: 'user_pinned_conversations',
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ['userId', 'conversationId']
      }
    ]
  }
);

module.exports = UserPinnedConversation;
