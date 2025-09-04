'use strict';

module.exports = (sequelize, DataTypes) => {
  const WrapUpCode = sequelize.define(
    'WrapUpCode',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      wrap_up_code: {
        type: DataTypes.STRING(225),
        allowNull: false,
        comment: 'Name for the wrapup code',
      },
      status: {
        type: DataTypes.ENUM('active', 'inactive'),
        allowNull: false,
        defaultValue: 'active',
        comment: 'Status of the wrapup code',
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
      tableName: 'WrapUpCode',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'WrapUpCode_wrap_up_code_idx',
          fields: ['wrap_up_code'],
        },
        {
          name: 'WrapUpCode_status_idx',
          fields: ['status'],
        },
      ],
    }
  );
  return WrapUpCode;
};
