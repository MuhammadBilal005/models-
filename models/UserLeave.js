'use strict';

module.exports = (sequelize, DataTypes) => {
  const UserLeave = sequelize.define(
    'UserLeave',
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
        onDelete: 'CASCADE',
      },
      allocated_days: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      used_days: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      carry_forward_days: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 0,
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
      tableName: 'UserLeave',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'UserLeave_user_id_idx',
          fields: ['user_id'],
        },
        {
          name: 'UserLeave_leave_id_idx',
          fields: ['leave_id'],
        },
        {
          name: 'UserLeave_user_leave_unique',
          fields: ['user_id', 'leave_id'],
          unique: true,
        },
      ],
    }
  );

  UserLeave.associate = function (models) {
    UserLeave.belongsTo(models.Users, {
      foreignKey: 'user_id',
      as: 'user',
    });

    UserLeave.belongsTo(models.Leave, {
      foreignKey: 'leave_id',
      as: 'leave',
    });

    UserLeave.hasMany(models.LeaveBalanceHistory, {
      foreignKey: 'user_id',
      as: 'balanceHistory',
    });
  };

  return UserLeave;
};
