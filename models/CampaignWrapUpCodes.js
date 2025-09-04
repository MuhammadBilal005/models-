'use strict';

module.exports = (sequelize, DataTypes) => {
  const CampaignWrapUpCodes = sequelize.define(
    'CampaignWrapUpCodes',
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
      wrap_up_code_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'WrapUpCode',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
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
      tableName: 'CampaignWrapUpCodes',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'CampaignWrapUpCodes_campaign_id_idx',
          fields: ['campaign_id'],
        },
        {
          name: 'CampaignWrapUpCodes_wrap_up_code_id_idx',
          fields: ['wrap_up_code_id'],
        },
        {
          name: 'CampaignWrapUpCodes_campaign_wrapup_unique_idx',
          fields: ['campaign_id', 'wrap_up_code_id'],
          unique: true,
        },
      ],
    }
  );

  return CampaignWrapUpCodes;
};
