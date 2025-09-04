'use strict';

module.exports = (sequelize, DataTypes) => {
  const PlanningReports = sequelize.define(
    'PlanningReports',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      shift_name: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      agent_name: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      activity: {
        type: DataTypes.ENUM(
          'working',
          'break',
          'lunch',
          'meeting',
          'training',
          'offline',
          'idle'
        ),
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
      tableName: 'PlanningReports',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'PlanningReports_shift_name_idx',
          fields: ['shift_name'],
        },
        {
          name: 'PlanningReports_agent_name_idx',
          fields: ['agent_name'],
        },
        {
          name: 'PlanningReports_activity_idx',
          fields: ['activity'],
        },
        {
          name: 'PlanningReports_status_idx',
          fields: ['status'],
        },
      ],
    }
  );

  return PlanningReports;
};
