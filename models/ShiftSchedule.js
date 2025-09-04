'use strict';

module.exports = (sequelize, DataTypes) => {
  const ShiftSchedule = sequelize.define(
    'ShiftSchedule',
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
      shift_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Shifts',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      assigned_by: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Users',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      date: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      replaced_shift_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'Shifts',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      shift_agent_type: {
        type: DataTypes.ENUM('regular', 'backup', 'overtime', 'temporary'),
        allowNull: false,
        defaultValue: 'regular',
      },
      status: {
        type: DataTypes.ENUM(
          'scheduled',
          'active',
          'completed',
          'cancelled',
          'missed'
        ),
        allowNull: false,
        defaultValue: 'scheduled',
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
      tableName: 'ShiftSchedule',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'ShiftSchedule_user_id_idx',
          fields: ['user_id'],
        },
        {
          name: 'ShiftSchedule_shift_id_idx',
          fields: ['shift_id'],
        },
        {
          name: 'ShiftSchedule_assigned_by_idx',
          fields: ['assigned_by'],
        },
        {
          name: 'ShiftSchedule_date_idx',
          fields: ['date'],
        },
        {
          name: 'ShiftSchedule_status_idx',
          fields: ['status'],
        },
        {
          name: 'ShiftSchedule_shift_agent_type_idx',
          fields: ['shift_agent_type'],
        },
        {
          name: 'ShiftSchedule_user_date_idx',
          fields: ['user_id', 'date'],
          unique: false,
        },
      ],
    }
  );

  return ShiftSchedule;
};
