'use strict';

module.exports = (sequelize, DataTypes) => {
  const Training = sequelize.define(
    'Training',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      name: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      fromDateTime: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      toDateTime: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      status: {
        type: DataTypes.ENUM('active', 'pending', 'inactive'),
        allowNull: false,
        defaultValue: 'pending',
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
      edit_by: {
        type: DataTypes.INTEGER,
        allowNull: true,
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
      tableName: 'Training',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'Training_status_idx',
          fields: ['status'],
        },
        {
          name: 'Training_fromDateTime_idx',
          fields: ['fromDateTime'],
        },
        {
          name: 'Training_toDateTime_idx',
          fields: ['toDateTime'],
        },
        {
          name: 'Training_created_by_idx',
          fields: ['created_by'],
        },
      ],
    }
  );

  Training.associate = function (models) {
    // Training belongs to User (created_by)
    Training.belongsTo(models.Users, {
      foreignKey: 'created_by',
      as: 'creator',
    });

    // Training belongs to User (edit_by)
    Training.belongsTo(models.Users, {
      foreignKey: 'edit_by',
      as: 'editor',
    });

    // Training belongs to many Users (through UserTrainingCampaign)
    Training.belongsToMany(models.Users, {
      through: models.UserTrainingCampaign,
      foreignKey: 'Training_id',
      otherKey: 'user_id',
      as: 'users',
    });

    // Training belongs to many Campaigns (through UserTrainingCampaign)
    Training.belongsToMany(models.Campaigns, {
      through: models.UserTrainingCampaign,
      foreignKey: 'Training_id',
      otherKey: 'Campaign_id',
      as: 'campaigns',
    });

    // Training has many UserTrainingCampaign
    Training.hasMany(models.UserTrainingCampaign, {
      foreignKey: 'Training_id',
      as: 'userTrainingCampaigns',
    });
  };

  return Training;
};
