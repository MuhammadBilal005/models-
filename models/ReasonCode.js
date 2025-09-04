'use strict';

module.exports = (sequelize, DataTypes) => {
  const ReasonCode = sequelize.define(
    'ReasonCode',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      code: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      category: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      display_name: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      description: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      approval_required: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      is_active: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },
      metadata: {
        type: DataTypes.JSON,
        allowNull: true,
      },
      system_generated: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      start_time: {
        type: DataTypes.DATE,
        allowNull: true,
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
      tableName: 'ReasonCode',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'ReasonCode_code_idx',
          fields: ['code'],
        },
        {
          name: 'ReasonCode_category_idx',
          fields: ['category'],
        },
        {
          name: 'ReasonCode_is_active_idx',
          fields: ['is_active'],
        },
        {
          name: 'ReasonCode_system_generated_idx',
          fields: ['system_generated'],
        },
        {
          name: 'ReasonCode_display_name_idx',
          fields: ['display_name'],
        },
      ],
    }
  );

  return ReasonCode;
};
