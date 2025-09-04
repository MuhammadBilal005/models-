'use strict';

module.exports = (sequelize, DataTypes) => {
  const ActivityLogs = sequelize.define(
    'ActivityLogs',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Users',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      activity: {
        type: DataTypes.ENUM(
          'login',
          'logout',
          'call_start',
          'call_end',
          'break_start',
          'break_end',
          'available',
          'unavailable',
          'busy',
          'away'
        ),
        allowNull: false,
      },
      reason_code_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'ReasonCode',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      metadata: {
        type: DataTypes.JSON,
        allowNull: true,
      },
      start_time: {
        type: DataTypes.DATE,
        allowNull: false,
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
      tableName: 'ActivityLogs',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'ActivityLogs_user_id_idx',
          fields: ['user_id'],
        },
        {
          name: 'ActivityLogs_activity_idx',
          fields: ['activity'],
        },
        {
          name: 'ActivityLogs_reason_code_id_idx',
          fields: ['reason_code_id'],
        },
        {
          name: 'ActivityLogs_start_time_idx',
          fields: ['start_time'],
        },
        {
          name: 'ActivityLogs_created_at_idx',
          fields: ['created_at'],
        },
      ],
    }
  );

  return ActivityLogs;
};
