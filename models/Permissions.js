'use strict';

module.exports = (sequelize, DataTypes) => {
  const Permissions = sequelize.define(
    'Permissions',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      permission: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      status: {
        type: DataTypes.ENUM('active', 'inactive', 'deleted'),
        allowNull: false,
        defaultValue: 'active',
      },
      // New hierarchical fields
      module: {
        type: DataTypes.STRING(255),
        allowNull: true,
        comment: 'Main module (e.g., dashboards, workforce, campaigns)',
      },
      sub_module: {
        type: DataTypes.STRING(255),
        allowNull: true,
        comment:
          'Sub-module within main module (e.g., inbound-dashboards, master-setup)',
      },
      feature: {
        type: DataTypes.STRING(255),
        allowNull: true,
        comment:
          'Specific feature within sub-module (e.g., call-summary, agent-wise)',
      },
      path: {
        type: DataTypes.STRING(500),
        allowNull: true,
        comment: 'Frontend route path for this permission',
      },
      display_name: {
        type: DataTypes.STRING(255),
        allowNull: true,
        comment: 'Human-readable display name for the permission',
      },
      hierarchy_level: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
        comment: 'Hierarchy level: 1=module, 2=sub-module, 3=feature',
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
      tableName: 'Permissions',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'Permissions_permission_idx',
          fields: ['permission'],
        },

        {
          name: 'Permissions_status_idx',
          fields: ['status'],
        },
        {
          name: 'Permissions_module_idx',
          fields: ['module'],
        },
        {
          name: 'Permissions_sub_module_idx',
          fields: ['sub_module'],
        },
        {
          name: 'Permissions_feature_idx',
          fields: ['feature'],
        },
        {
          name: 'Permissions_hierarchy_level_idx',
          fields: ['hierarchy_level'],
        },
        {
          name: 'Permissions_path_idx',
          fields: ['path'],
        },
      ],
    }
  );

  return Permissions;
};
