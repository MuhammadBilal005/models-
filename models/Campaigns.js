'use strict';

module.exports = (sequelize, DataTypes) => {
  const Campaigns = sequelize.define(
    'Campaigns',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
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
      name: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      campaign_type: {
        type: DataTypes.ENUM('human', 'bot', 'hybrid'),
        allowNull: false,
      },
      bot_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'Bots',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      // score_card_id removed - now using CampaignsScorecards junction table for multiple scorecards
      start_date: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      end_date: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      direction: {
        type: DataTypes.ENUM('inbound', 'outbound'),
        allowNull: false,
      },
      number_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'Numbers',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      lead_list_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'LeadsList',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      workflow: {
        type: DataTypes.JSON,
        allowNull: true,
        comment: 'Campaign workflow configuration',
      },
      status: {
        type: DataTypes.ENUM(
          'created',
          'active',
          'paused',
          'completed',
          'inactive'
        ),
        allowNull: false,
        defaultValue: 'created',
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
      tableName: 'Campaigns',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'Campaigns_department_id_idx',
          fields: ['department_id'],
        },
        {
          name: 'Campaigns_created_by_idx',
          fields: ['created_by'],
        },
        {
          name: 'Campaigns_campaign_type_idx',
          fields: ['campaign_type'],
        },
        {
          name: 'Campaigns_bot_id_idx',
          fields: ['bot_id'],
        },
        // score_card_id index removed - now using CampaignsScorecards junction table
        {
          name: 'Campaigns_lead_list_id_idx',
          fields: ['lead_list_id'],
        },
        {
          name: 'Campaigns_direction_idx',
          fields: ['direction'],
        },
        {
          name: 'Campaigns_number_id_idx',
          fields: ['number_id'],
        },
        {
          name: 'Campaigns_status_idx',
          fields: ['status'],
        },
        {
          name: 'Campaigns_start_date_idx',
          fields: ['start_date'],
        },
        {
          name: 'Campaigns_end_date_idx',
          fields: ['end_date'],
        },
      ],
    }
  );

  Campaigns.associate = function (models) {
    // Campaigns belongs to Department
    Campaigns.belongsTo(models.Departments, {
      foreignKey: 'department_id',
      as: 'department',
    });

    // Campaigns belongs to User (created_by)
    Campaigns.belongsTo(models.Users, {
      foreignKey: 'created_by',
      as: 'creator',
    });

    // Campaigns belongs to Bot (optional)
    Campaigns.belongsTo(models.Bots, {
      foreignKey: 'bot_id',
      as: 'bot',
    });

    // Campaigns belongs to Number (optional)
    Campaigns.belongsTo(models.Numbers, {
      foreignKey: 'number_id',
      as: 'number',
    });

    // Campaigns belongs to many Scorecards (through CampaignsScorecards)
    Campaigns.belongsToMany(models.Scorecards, {
      through: models.CampaignsScorecards,
      foreignKey: 'campaign_id',
      otherKey: 'scorecard_id',
      as: 'scorecards',
    });

    // Campaigns belongs to LeadsList (optional)
    Campaigns.belongsTo(models.LeadsList, {
      foreignKey: 'lead_list_id',
      as: 'leadList',
    });

    // Campaigns has many Leads
    Campaigns.hasMany(models.Leads, {
      foreignKey: 'campaign_id',
      as: 'leads',
    });

    // Campaigns has many CampaignSchedules
    Campaigns.hasMany(models.CampaignSchedule, {
      foreignKey: 'campaign_id',
      as: 'schedules',
    });

    // Campaigns has many CampaignOutcomes
    Campaigns.hasMany(models.CampaignOutcome, {
      foreignKey: 'campaign_id',
      as: 'outcomes',
    });

    // Campaigns belongs to many WrapUpCodes (through CampaignWrapUpCodes)
    Campaigns.belongsToMany(models.WrapUpCode, {
      through: models.CampaignWrapUpCodes,
      foreignKey: 'campaign_id',
      otherKey: 'wrap_up_code_id',
      as: 'wrapupCodes',
    });

    // Campaigns has many UserCampaigns
    Campaigns.hasMany(models.UserCampaigns, {
      foreignKey: 'campaign_id',
      as: 'userCampaigns',
    });

    // Campaigns belongs to many Users (through UserCampaigns)
    Campaigns.belongsToMany(models.Users, {
      through: models.UserCampaigns,
      foreignKey: 'campaign_id',
      otherKey: 'user_id',
      as: 'users',
    });
  };

  return Campaigns;
};
