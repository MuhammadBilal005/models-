'use strict';

module.exports = (sequelize, DataTypes) => {
  const CapacityPlanning = sequelize.define(
    'CapacityPlanning',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      planned_by: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Users',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      plan_type: {
        type: DataTypes.ENUM('shift_wise', 'campaign_wise'),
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
      reference_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        comment: 'shift_id or campaign_id based on plan_type',
      },
      direction: {
        type: DataTypes.ENUM('inbound', 'outbound', 'both'),
        allowNull: false,
      },
      required_agents: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      allocated_agents: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      from_date: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      to_date: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      status: {
        type: DataTypes.ENUM('planned', 'active', 'completed'),
        allowNull: false,
        defaultValue: 'planned',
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
      tableName: 'CapacityPlanning',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'CapacityPlanning_planned_by_idx',
          fields: ['planned_by'],
        },
        {
          name: 'CapacityPlanning_department_id_idx',
          fields: ['department_id'],
        },
        {
          name: 'CapacityPlanning_reference_id_idx',
          fields: ['reference_id'],
        },
        {
          name: 'CapacityPlanning_direction_idx',
          fields: ['direction'],
        },
        {
          name: 'CapacityPlanning_plan_reference_idx',
          fields: ['plan_type', 'reference_id'],
        },
        {
          name: 'CapacityPlanning_plan_type_idx',
          fields: ['plan_type'],
        },
        {
          name: 'CapacityPlanning_status_idx',
          fields: ['status'],
        },
        {
          name: 'CapacityPlanning_from_date_idx',
          fields: ['from_date'],
        },
        {
          name: 'CapacityPlanning_to_date_idx',
          fields: ['to_date'],
        },
        {
          name: 'CapacityPlanning_date_range_idx',
          fields: ['from_date', 'to_date'],
        },
      ],
    }
  );

  CapacityPlanning.associate = function (models) {
    // CapacityPlanning belongs to User (planned_by)
    CapacityPlanning.belongsTo(models.Users, {
      foreignKey: 'planned_by',
      as: 'planner',
    });

    // CapacityPlanning belongs to Department
    CapacityPlanning.belongsTo(models.Departments, {
      foreignKey: 'department_id',
      as: 'department',
    });

    // CapacityPlanning belongs to Shifts (when plan_type = 'shift_wise')
    CapacityPlanning.belongsTo(models.Shifts, {
      foreignKey: 'reference_id',
      as: 'shift',
      constraints: false,
    });

    // CapacityPlanning belongs to Campaigns (when plan_type = 'campaign_wise')
    CapacityPlanning.belongsTo(models.Campaigns, {
      foreignKey: 'reference_id',
      as: 'campaign',
      constraints: false,
    });
  };

  return CapacityPlanning;
};
