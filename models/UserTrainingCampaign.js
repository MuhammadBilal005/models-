'use strict';

module.exports = (sequelize, DataTypes) => {
  const UserTrainingCampaign = sequelize.define(
    'UserTrainingCampaign',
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
      Training_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Training',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      Campaign_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Campaigns',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      status: {
        type: DataTypes.ENUM(
          'training',
          'trained_on',
          'assigned_on',
          'inactive'
        ),
        allowNull: false,
        defaultValue: 'training',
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
      tableName: 'UserTrainingCampaign',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'UserTrainingCampaign_user_id_idx',
          fields: ['user_id'],
        },
        {
          name: 'UserTrainingCampaign_Training_id_idx',
          fields: ['Training_id'],
        },
        {
          name: 'UserTrainingCampaign_Campaign_id_idx',
          fields: ['Campaign_id'],
        },
        {
          name: 'UserTrainingCampaign_status_idx',
          fields: ['status'],
        },
        {
          name: 'UserTrainingCampaign_unique_assignment_idx',
          fields: ['user_id', 'Training_id', 'Campaign_id'],
          unique: true,
        },
      ],
    }
  );

  UserTrainingCampaign.associate = function (models) {
    // UserTrainingCampaign belongs to User
    UserTrainingCampaign.belongsTo(models.Users, {
      foreignKey: 'user_id',
      as: 'user',
    });

    // UserTrainingCampaign belongs to Training
    UserTrainingCampaign.belongsTo(models.Training, {
      foreignKey: 'Training_id',
      as: 'training',
    });

    // UserTrainingCampaign belongs to Campaign
    UserTrainingCampaign.belongsTo(models.Campaigns, {
      foreignKey: 'Campaign_id',
      as: 'campaign',
    });
  };

  return UserTrainingCampaign;
};
