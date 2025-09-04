'use strict';

module.exports = (sequelize, DataTypes) => {
  const AttendanceDetail = sequelize.define(
    'AttendanceDetail',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      attendance_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Attendance',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      late_mins: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 0,
        comment: 'Minutes late for check-in',
      },
      early_out_mins: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 0,
        comment: 'Minutes early for check-out',
      },
      overtime_mins: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 0,
        comment: 'Overtime minutes worked',
      },
      break_mins: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 0,
        comment: 'Total break minutes taken',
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
      tableName: 'AttendanceDetail',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'AttendanceDetail_attendance_id_idx',
          fields: ['attendance_id'],
        },
        {
          name: 'AttendanceDetail_late_mins_idx',
          fields: ['late_mins'],
        },
        {
          name: 'AttendanceDetail_overtime_mins_idx',
          fields: ['overtime_mins'],
        },
      ],
    }
  );

  AttendanceDetail.associate = function (_models) {
    // Associations are defined in models/index.js
  };

  return AttendanceDetail;
};
