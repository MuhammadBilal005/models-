'use strict';

module.exports = (sequelize, DataTypes) => {
  const Designations = sequelize.define(
    'Designations',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      title: {
        type: DataTypes.STRING(255),
        allowNull: false,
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
      tableName: 'Designations',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'Designations_title_idx',
          fields: ['title'],
        },
        {
          name: 'Designations_status_idx',
          fields: ['status'],
        },
        {
          name: 'Designations_title_unique',
          fields: ['title'],
          unique: true,
        },
      ],
    }
  );

  return Designations;
};
