'use strict';

module.exports = (sequelize, DataTypes) => {
  const BotFunction = sequelize.define(
    'BotFunction',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      function_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Functions',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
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
      tableName: 'BotFunction',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'BotFunction_function_id_idx',
          fields: ['function_id'],
        },
        {
          name: 'BotFunction_bot_id_idx',
          fields: ['bot_id'],
        },
        {
          name: 'BotFunction_status_idx',
          fields: ['status'],
        },
        {
          name: 'BotFunction_bot_function_idx',
          fields: ['bot_id', 'function_id'],
          unique: true,
        },
      ],
    }
  );

  return BotFunction;
};
