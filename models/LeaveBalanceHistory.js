'use strict';

module.exports = (sequelize, DataTypes) => {
  const LeaveBalanceHistory = sequelize.define(
    'LeaveBalanceHistory',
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
        onDelete: 'CASCADE',
      },
      year: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      transaction_type: {
        type: DataTypes.ENUM(
          'allocation',
          'deduction',
          'adjustment',
          'carry_forward',
          'expiry'
        ),
        allowNull: false,
      },
      days: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      balance_before: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      balance_after: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      reference_type: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      reference_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      remarks: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      processed_by: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Users',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      created_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      tableName: 'LeaveBalanceHistory',
      freezeTableName: true,
      timestamps: false,
      indexes: [
        {
          name: 'LeaveBalanceHistory_user_id_idx',
          fields: ['user_id'],
        },
        {
          name: 'LeaveBalanceHistory_leave_id_idx',
          fields: ['leave_id'],
        },
        {
          name: 'LeaveBalanceHistory_year_idx',
          fields: ['year'],
        },
        {
          name: 'LeaveBalanceHistory_transaction_type_idx',
          fields: ['transaction_type'],
        },
        {
          name: 'LeaveBalanceHistory_processed_by_idx',
          fields: ['processed_by'],
        },
        {
          name: 'LeaveBalanceHistory_reference_idx',
          fields: ['reference_type', 'reference_id'],
        },
      ],
    }
  );

  LeaveBalanceHistory.associate = function (models) {
    LeaveBalanceHistory.belongsTo(models.Users, {
      foreignKey: 'user_id',
      as: 'user',
    });

    LeaveBalanceHistory.belongsTo(models.Leave, {
      foreignKey: 'leave_id',
      as: 'leave',
    });

    LeaveBalanceHistory.belongsTo(models.Users, {
      foreignKey: 'processed_by',
      as: 'processedBy',
    });
  };

  return LeaveBalanceHistory;
};
