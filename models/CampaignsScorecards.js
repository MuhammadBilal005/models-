'use strict';

module.exports = (sequelize, DataTypes) => {
  const CampaignsScorecards = sequelize.define(
    'CampaignsScorecards',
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
      scorecard_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Scorecards',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
    },
    {
      tableName: 'CampaignsScorecards',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'CampaignsScorecards_campaign_scorecard_unique_idx',
          unique: true,
          fields: ['campaign_id', 'scorecard_id'],
        },
        {
          name: 'CampaignsScorecards_campaign_id_idx',
          fields: ['campaign_id'],
        },
        {
          name: 'CampaignsScorecards_scorecard_id_idx',
          fields: ['scorecard_id'],
        },
      ],
    }
  );

  CampaignsScorecards.associate = function (models) {
    CampaignsScorecards.belongsTo(models.Campaigns, {
      foreignKey: 'campaign_id',
      as: 'campaign',
    });

    CampaignsScorecards.belongsTo(models.Scorecards, {
      foreignKey: 'scorecard_id',
      as: 'scorecard',
    });
  };

  return CampaignsScorecards;
};
