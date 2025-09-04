'use strict';

module.exports = (sequelize, DataTypes) => {
  const DefaultPermission = sequelize.define(
    'DefaultPermission',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      role_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Roles',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      permission_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Permissions',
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
      tableName: 'DefaultPermission',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'DefaultPermission_role_id_idx',
          fields: ['role_id'],
        },
        {
          name: 'DefaultPermission_permission_id_idx',
          fields: ['permission_id'],
        },

        {
          name: 'DefaultPermission_status_idx',
          fields: ['status'],
        },
        {
          name: 'DefaultPermission_role_permission_idx',
          fields: ['role_id', 'permission_id'],
          unique: true,
        },
      ],
    }
  );

  return DefaultPermission;
};
