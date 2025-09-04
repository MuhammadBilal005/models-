'use strict';

module.exports = (sequelize, DataTypes) => {
  const Leave = sequelize.define(
    'Leave',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      title: {
        type: DataTypes.STRING(225),
        allowNull: false,
      },
      quota: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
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
      tableName: 'Leave',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'Leave_title_idx',
          fields: ['title'],
        },
        {
          name: 'Leave_status_idx',
          fields: ['status'],
        },
      ],
    }
  );

  Leave.associate = function (models) {
    // Define associations here
    if (models.UserLeave) {
      Leave.hasMany(models.UserLeave, {
        foreignKey: 'leave_id',
        as: 'userLeaves',
      });
    }

    if (models.LeaveRequest) {
      Leave.hasMany(models.LeaveRequest, {
        foreignKey: 'leave_id',
        as: 'leaveRequests',
      });
    }
  };

  // Instance methods
  Leave.prototype.isActive = function () {
    return this.status === 'active';
  };

  // Class methods
  Leave.findActiveLeaves = function () {
    return this.findAll({
      where: { status: 'active' },
    });
  };

  return Leave;
};
