'use strict';

module.exports = (sequelize, DataTypes) => {
  const LeaveRequest = sequelize.define(
    'LeaveRequest',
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
      leave_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Leave',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT',
      },
      start_date: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      end_date: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      reason: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      support_doc_url: {
        type: DataTypes.STRING(500),
        allowNull: true,
      },
      half_day: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      half_day_period: {
        type: DataTypes.ENUM('morning', 'afternoon'),
        allowNull: true,
      },
      processed_by: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'Users',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      processed_at: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      comments: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      status: {
        type: DataTypes.ENUM('pending', 'approved', 'rejected', 'cancelled'),
        allowNull: false,
        defaultValue: 'pending',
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
      tableName: 'LeaveRequest',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'LeaveRequest_user_id_idx',
          fields: ['user_id'],
        },
        {
          name: 'LeaveRequest_leave_id_idx',
          fields: ['leave_id'],
        },
        {
          name: 'LeaveRequest_status_idx',
          fields: ['status'],
        },
        {
          name: 'LeaveRequest_processed_by_idx',
          fields: ['processed_by'],
        },
        {
          name: 'LeaveRequest_start_date_idx',
          fields: ['start_date'],
        },
        {
          name: 'LeaveRequest_end_date_idx',
          fields: ['end_date'],
        },
      ],
    }
  );

  LeaveRequest.associate = function (models) {
    LeaveRequest.belongsTo(models.Users, {
      foreignKey: 'user_id',
      as: 'user',
    });

    LeaveRequest.belongsTo(models.Leave, {
      foreignKey: 'leave_id',
      as: 'leave',
    });

    LeaveRequest.belongsTo(models.Users, {
      foreignKey: 'processed_by',
      as: 'processedBy',
    });
  };

  return LeaveRequest;
};
