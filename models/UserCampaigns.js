'use strict';

module.exports = (sequelize, DataTypes) => {
  const UserCampaigns = sequelize.define(
    'UserCampaigns',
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
      campaign_id: {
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
      tableName: 'UserCampaigns',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'UserCampaigns_user_id_idx',
          fields: ['user_id'],
        },
        {
          name: 'UserCampaigns_campaign_id_idx',
          fields: ['campaign_id'],
        },
        {
          name: 'UserCampaigns_status_idx',
          fields: ['status'],
        },
        {
          name: 'UserCampaigns_user_campaign_idx',
          fields: ['user_id', 'campaign_id'],
          unique: true,
        },
      ],
    }
  );

  UserCampaigns.associate = function (models) {
    // UserCampaigns belongs to User
    UserCampaigns.belongsTo(models.Users, {
      foreignKey: 'user_id',
      as: 'user',
    });

    // UserCampaigns belongs to Campaign
    UserCampaigns.belongsTo(models.Campaigns, {
      foreignKey: 'campaign_id',
      as: 'campaign',
    });
  };

  return UserCampaigns;
};
