'use strict';

module.exports = (sequelize, DataTypes) => {
  const Attendance = sequelize.define(
    'Attendance',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      shift_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'Shifts',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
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
      login_time: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      logout_time: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      date: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      on_leave: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      auto_marked: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      status: {
        type: DataTypes.ENUM(
          'present',
          'absent',
          'late',
          'early_departure',
          'half_day',
          'on_leave',
          'holiday'
        ),
        allowNull: false,
        defaultValue: 'present',
      },
    },
    {
      tableName: 'Attendance',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'Attendance_shift_id_idx',
          fields: ['shift_id'],
        },
        {
          name: 'Attendance_user_id_idx',
          fields: ['user_id'],
        },
        {
          name: 'Attendance_date_idx',
          fields: ['date'],
        },
        {
          name: 'Attendance_status_idx',
          fields: ['status'],
        },
        {
          name: 'Attendance_login_time_idx',
          fields: ['login_time'],
        },
        {
          name: 'Attendance_logout_time_idx',
          fields: ['logout_time'],
        },
        {
          name: 'Attendance_on_leave_idx',
          fields: ['on_leave'],
        },
        {
          name: 'Attendance_auto_marked_idx',
          fields: ['auto_marked'],
        },
        {
          unique: true,
          fields: ['user_id', 'date'],
          name: 'Attendance_user_date_unique',
        },
      ],
    }
  );

  Attendance.associate = function (models) {
    // Define associations here
    if (models.User) {
      Attendance.belongsTo(models.User, {
        foreignKey: 'user_id',
        as: 'user',
      });
    }

    if (models.Shift) {
      Attendance.belongsTo(models.Shift, {
        foreignKey: 'shift_id',
        as: 'shift',
      });
    }
  };

  // Instance methods
  Attendance.prototype.isPresent = function () {
    return this.status === 'present';
  };

  Attendance.prototype.isAbsent = function () {
    return this.status === 'absent';
  };

  Attendance.prototype.isLate = function () {
    return this.status === 'late';
  };

  Attendance.prototype.isEarlyDeparture = function () {
    return this.status === 'early_departure';
  };

  Attendance.prototype.isHalfDay = function () {
    return this.status === 'half_day';
  };

  Attendance.prototype.getWorkDuration = function () {
    if (!this.login_time || !this.logout_time) {
      return null;
    }
    return this.logout_time - this.login_time;
  };

  Attendance.prototype.isLoggedIn = function () {
    return this.login_time && !this.logout_time;
  };

  // Class methods
  Attendance.findByUserId = function (userId, startDate, endDate) {
    const whereClause = { user_id: userId };

    if (startDate && endDate) {
      whereClause.date = {
        [sequelize.Op.between]: [startDate, endDate],
      };
    }

    return this.findAll({
      where: whereClause,
      include: ['shift'],
      order: [['date', 'DESC']],
    });
  };

  Attendance.findByDate = function (date) {
    return this.findAll({
      where: { date: date },
      include: ['user', 'shift'],
    });
  };

  Attendance.findByStatus = function (status) {
    return this.findAll({
      where: { status: status },
      include: ['user', 'shift'],
    });
  };

  Attendance.findActiveLogins = function () {
    return this.findAll({
      where: {
        login_time: { [sequelize.Op.ne]: null },
        logout_time: null,
      },
      include: ['user', 'shift'],
    });
  };

  return Attendance;
};
