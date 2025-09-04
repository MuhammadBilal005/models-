'use strict';

module.exports = (sequelize, DataTypes) => {
  const CampaignSchedule = sequelize.define(
    'CampaignSchedule',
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
      day: {
        type: DataTypes.ENUM(
          'monday',
          'tuesday',
          'wednesday',
          'thursday',
          'friday',
          'saturday',
          'sunday'
        ),
        allowNull: false,
      },
      start_time: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      end_time: {
        type: DataTypes.DATE,
        allowNull: false,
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
      tableName: 'CampaignSchedule',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',

      indexes: [
        {
          name: 'CampaignSchedule_campaign_id_idx',
          fields: ['campaign_id'],
        },
        {
          name: 'CampaignSchedule_day_idx',
          fields: ['day'],
        },
        {
          name: 'CampaignSchedule_status_idx',
          fields: ['status'],
        },
        {
          name: 'CampaignSchedule_start_time_idx',
          fields: ['start_time'],
        },
        {
          name: 'CampaignSchedule_end_time_idx',
          fields: ['end_time'],
        },
        {
          name: 'CampaignSchedule_campaign_day_idx',
          fields: ['campaign_id', 'day'],
          // Removed unique constraint to allow multiple schedules per day
        },
      ],
    }
  );

  return CampaignSchedule;
};
