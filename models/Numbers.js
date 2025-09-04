'use strict';

module.exports = (sequelize, DataTypes) => {
  const Numbers = sequelize.define(
    'Numbers',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      number: {
        type: DataTypes.STRING(255),
        allowNull: false,
        unique: true,
      },
      department_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Departments',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT',
      },
      provider: {
        type: DataTypes.ENUM('twilio', 'plivo', 'nexmo', 'custom'),
        allowNull: false,
        defaultValue: 'custom',
      },
      status: {
        type: DataTypes.ENUM('active', 'inactive', 'suspended'),
        allowNull: false,
        defaultValue: 'active',
      },
      created_by: {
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
      updated_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      tableName: 'Numbers',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'Numbers_number_idx',
          unique: true,
          fields: ['number'],
        },
        {
          name: 'Numbers_department_id_idx',
          fields: ['department_id'],
        },
        {
          name: 'Numbers_status_idx',
          fields: ['status'],
        },
        {
          name: 'Numbers_provider_idx',
          fields: ['provider'],
        },
        {
          name: 'Numbers_created_by_idx',
          fields: ['created_by'],
        },
      ],
    }
  );

  Numbers.associate = function (models) {
    // Numbers belongs to Department
    Numbers.belongsTo(models.Departments, {
      foreignKey: 'department_id',
      as: 'department',
    });

    // Numbers belongs to User (created_by)
    Numbers.belongsTo(models.Users, {
      foreignKey: 'created_by',
      as: 'creator',
    });

    // Numbers can be used by Bots
    Numbers.hasMany(models.Bots, {
      foreignKey: 'number_id',
      as: 'bots',
    });

    // Numbers can be used by Campaigns
    Numbers.hasMany(models.Campaigns, {
      foreignKey: 'number_id',
      as: 'campaigns',
    });
  };

  return Numbers;
};
