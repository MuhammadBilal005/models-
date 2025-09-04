'use strict';

module.exports = (sequelize, DataTypes) => {
  const LeaveAllocationHistory = sequelize.define(
    'LeaveAllocationHistory',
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
          model: 'Leaves',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT',
      },
      action: {
        type: DataTypes.ENUM(
          'allocation_created',
          'allocation_updated',
          'allocation_deleted',
          'entitlement_adjusted',
          'annual_reset',
          'allocation_approved',
          'balance_adjusted',
          'carry_forward_applied'
        ),
        allowNull: false,
      },
      previous_balance: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      change_amount: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      new_balance: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      reason: {
        type: DataTypes.STRING(500),
        allowNull: true,
      },
      metadata: {
        type: DataTypes.JSON,
        allowNull: true,
      },
      created_by: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Users',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT',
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
      tableName: 'LeaveAllocationHistory',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'LeaveAllocationHistory_user_id_idx',
          fields: ['user_id'],
        },
        {
          name: 'LeaveAllocationHistory_leave_id_idx',
          fields: ['leave_id'],
        },
        {
          name: 'LeaveAllocationHistory_action_idx',
          fields: ['action'],
        },
        {
          name: 'LeaveAllocationHistory_created_by_idx',
          fields: ['created_by'],
        },
        {
          name: 'LeaveAllocationHistory_created_at_idx',
          fields: ['created_at'],
        },
      ],
    }
  );

  LeaveAllocationHistory.associate = function (models) {
    LeaveAllocationHistory.belongsTo(models.Users, {
      foreignKey: 'user_id',
      as: 'user',
    });

    LeaveAllocationHistory.belongsTo(models.Leave, {
      foreignKey: 'leave_id',
      as: 'leave',
    });

    LeaveAllocationHistory.belongsTo(models.Users, {
      foreignKey: 'created_by',
      as: 'createdBy',
    });
  };

  return LeaveAllocationHistory;
};
