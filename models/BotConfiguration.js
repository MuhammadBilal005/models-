'use strict';

module.exports = (sequelize, DataTypes) => {
  const BotConfiguration = sequelize.define(
    'BotConfiguration',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      bot_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Bots',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      type: {
        type: DataTypes.ENUM('inbound', 'outbound'),
        allowNull: false,
      },
      instructions: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      max_call_duration: {
        type: DataTypes.INTEGER,
        allowNull: true,
        comment: 'Maximum call duration in seconds',
      },
      greeting: {
        type: DataTypes.TEXT,
        allowNull: true,
        comment: 'Greeting message for the bot configuration',
      },
      status: {
        type: DataTypes.ENUM('active', 'inactive'),
        allowNull: false,
        defaultValue: 'active',
      },
      created_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
      updated_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      tableName: 'BotConfiguration',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'BotConfiguration_bot_id_idx',
          fields: ['bot_id'],
        },
        {
          name: 'BotConfiguration_type_idx',
          fields: ['type'],
        },
        {
          name: 'BotConfiguration_status_idx',
          fields: ['status'],
        },
        {
          name: 'BotConfiguration_bot_type_idx',
          fields: ['bot_id', 'type'],
          unique: true,
        },
      ],
    }
  );

  return BotConfiguration;
};
