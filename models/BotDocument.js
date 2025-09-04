'use strict';

module.exports = (sequelize, DataTypes) => {
  const BotDocument = sequelize.define(
    'BotDocument',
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
      document_name: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      document_url: {
        type: DataTypes.STRING(500),
        allowNull: false,
      },
      document_type: {
        type: DataTypes.ENUM('pdf', 'doc', 'docx', 'txt', 'csv', 'json'),
        allowNull: false,
      },
      file_size: {
        type: DataTypes.INTEGER,
        allowNull: true,
        comment: 'File size in bytes',
      },
      status: {
        type: DataTypes.ENUM('active', 'inactive', 'processing', 'error'),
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
      tableName: 'BotDocument',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'BotDocument_bot_id_idx',
          fields: ['bot_id'],
        },
        {
          name: 'BotDocument_document_name_idx',
          fields: ['document_name'],
        },
        {
          name: 'BotDocument_document_type_idx',
          fields: ['document_type'],
        },
        {
          name: 'BotDocument_status_idx',
          fields: ['status'],
        },
      ],
    }
  );

  return BotDocument;
};
