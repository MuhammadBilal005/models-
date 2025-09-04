'use strict';

module.exports = (sequelize, DataTypes) => {
  const SwapRequest = sequelize.define(
    'SwapRequest',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      requested_by: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Users',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      approved_by: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'Users',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      swap_to_userid: {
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
      swap_shift_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Shifts',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      date: {
        type: DataTypes.DATE,
        allowNull: false,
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
      tableName: 'SwapRequest',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'SwapRequest_requested_by_idx',
          fields: ['requested_by'],
        },
        {
          name: 'SwapRequest_approved_by_idx',
          fields: ['approved_by'],
        },
        {
          name: 'SwapRequest_swap_to_userid_idx',
          fields: ['swap_to_userid'],
        },
        {
          name: 'SwapRequest_shift_id_idx',
          fields: ['shift_id'],
        },
        {
          name: 'SwapRequest_swap_shift_id_idx',
          fields: ['swap_shift_id'],
        },
        {
          name: 'SwapRequest_date_idx',
          fields: ['date'],
        },
        {
          name: 'SwapRequest_status_idx',
          fields: ['status'],
        },
      ],
    }
  );

  SwapRequest.associate = function (models) {
    SwapRequest.belongsTo(models.Users, {
      foreignKey: 'requested_by',
      as: 'requestedBy',
    });

    SwapRequest.belongsTo(models.Users, {
      foreignKey: 'approved_by',
      as: 'approvedBy',
    });

    SwapRequest.belongsTo(models.Users, {
      foreignKey: 'swap_to_userid',
      as: 'swapToUser',
    });

    SwapRequest.belongsTo(models.Shifts, {
      foreignKey: 'shift_id',
      as: 'shift',
    });

    SwapRequest.belongsTo(models.Shifts, {
      foreignKey: 'swap_shift_id',
      as: 'swapShift',
    });
  };

  return SwapRequest;
};
