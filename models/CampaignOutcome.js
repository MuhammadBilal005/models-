'use strict';

module.exports = (sequelize, DataTypes) => {
  const CampaignOutcome = sequelize.define(
    'CampaignOutcome',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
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
      name: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      definition: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      example: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      if_true: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      if_false: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      if_none: {
        type: DataTypes.STRING(255),
        allowNull: true,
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
      tableName: 'CampaignOutcome',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'CampaignOutcome_campaign_id_idx',
          fields: ['campaign_id'],
        },
        {
          name: 'CampaignOutcome_status_idx',
          fields: ['status'],
        },
        {
          name: 'CampaignOutcome_name_idx',
          fields: ['name'],
        },
        {
          name: 'CampaignOutcome_campaign_name_idx',
          fields: ['campaign_id', 'name'],
          unique: true,
        },
      ],
    }
  );

  return CampaignOutcome;
};
