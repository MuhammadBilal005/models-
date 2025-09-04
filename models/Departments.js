'use strict';

module.exports = (sequelize, DataTypes) => {
  const Departments = sequelize.define(
    'Departments',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      name: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      parent_id: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      top_id: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      industry: {
        type: DataTypes.ENUM(
          'healthcare',
          'finance',
          'retail',
          'technology',
          'education',
          'manufacturing',
          'government',
          'telecommunications',
          'insurance',
          'other'
        ),
        allowNull: false,
      },
      address: {
        type: DataTypes.JSON,
        allowNull: true,
      },
      email: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      phone: {
        type: DataTypes.STRING(250),
        allowNull: true,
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
      tableName: 'Departments',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'Departments_name_idx',
          fields: ['name'],
        },
        {
          name: 'Departments_parent_id_idx',
          fields: ['parent_id'],
        },
        {
          name: 'Departments_top_id_idx',
          fields: ['top_id'],
        },
        {
          name: 'Departments_industry_idx',
          fields: ['industry'],
        },
        {
          name: 'Departments_status_idx',
          fields: ['status'],
        },
        {
          name: 'Departments_email_idx',
          fields: ['email'],
        },
      ],
    }
  );

  return Departments;
};
