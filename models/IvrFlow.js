'use strict';

module.exports = (sequelize, DataTypes) => {
  const IVRFlow = sequelize.define(
    'IVRFlow',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      department_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Departments',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT',
      },
      created_by: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Users',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      name: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      status: {
        type: DataTypes.ENUM('active', 'inactive', 'draft', 'testing'),
        allowNull: false,
        defaultValue: 'draft',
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
      tableName: 'IVRFlow',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'IVRFlow_department_id_idx',
          fields: ['department_id'],
        },
        {
          name: 'IVRFlow_created_by_idx',
          fields: ['created_by'],
        },
        {
          name: 'IVRFlow_status_idx',
          fields: ['status'],
        },
        {
          name: 'IVRFlow_name_idx',
          fields: ['name'],
        },
      ],
    }
  );

  IVRFlow.associate = function (models) {
    // IVRFlow belongs to Department
    IVRFlow.belongsTo(models.Departments, {
      foreignKey: 'department_id',
      as: 'department',
    });

    // IVRFlow belongs to User (created_by)
    IVRFlow.belongsTo(models.Users, {
      foreignKey: 'created_by',
      as: 'creator',
    });

    // IVRFlow has many IVRNodes
    IVRFlow.hasMany(models.IVRNodes, {
      foreignKey: 'flow_id',
      as: 'nodes',
    });
  };

  return IVRFlow;
};
