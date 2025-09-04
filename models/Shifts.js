'use strict';

module.exports = (sequelize, DataTypes) => {
  const Shifts = sequelize.define(
    'Shifts',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      shift_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      start_time: {
        type: DataTypes.TIME,
        allowNull: false,
      },
      end_time: {
        type: DataTypes.TIME,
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
      tableName: 'Shifts',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'Shifts_shift_name_idx',
          fields: ['shift_name'],
        },
        {
          name: 'Shifts_start_time_idx',
          fields: ['start_time'],
        },
        {
          name: 'Shifts_end_time_idx',
          fields: ['end_time'],
        },
        {
          name: 'Shifts_status_idx',
          fields: ['status'],
        },
      ],
    }
  );

  return Shifts;
};
