'use strict';

module.exports = (sequelize, DataTypes) => {
  const CallDetail = sequelize.define(
    'CallDetail',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      call_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'CallLog',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      call_duration: {
        type: DataTypes.INTEGER,
        allowNull: true,
        comment: 'Call duration in seconds',
      },
      call_recording: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      call_summary: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      call_outcome: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      call_start_time: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      call_end_time: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      call_hold_time: {
        type: DataTypes.INTEGER,
        allowNull: true,
        comment: 'Hold time in seconds',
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
      tableName: 'CallDetail',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'CallDetail_call_id_idx',
          fields: ['call_id'],
        },
        {
          name: 'CallDetail_status_idx',
          fields: ['status'],
        },
        {
          name: 'CallDetail_call_start_time_idx',
          fields: ['call_start_time'],
        },
        {
          name: 'CallDetail_call_end_time_idx',
          fields: ['call_end_time'],
        },
        {
          name: 'CallDetail_call_outcome_idx',
          fields: ['call_outcome'],
        },
      ],
    }
  );

  return CallDetail;
};
