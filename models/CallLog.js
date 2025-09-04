'use strict';

module.exports = (sequelize, DataTypes) => {
  const CallLog = sequelize.define(
    'CallLog',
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
      agent_type: {
        type: DataTypes.ENUM('human', 'bot'),
        allowNull: false,
      },
      agent_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'Users',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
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
      lead_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'Leads',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      scorecard_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'Scorecards',
          key: 'scorecard_id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      call_direction: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      campaign_id: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      hangup_by: {
        type: DataTypes.ENUM('agent', 'customer', 'system'),
        allowNull: true,
      },
      escalation: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      language_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'Languages',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      wrapup_code_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'WrapUpCode',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      reversion_req: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      scoring_status: {
        type: DataTypes.ENUM('pending', 'in_progress', 'completed', 'failed'),
        allowNull: false,
        defaultValue: 'pending',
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
      tableName: 'CallLog',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'CallLog_department_id_idx',
          fields: ['department_id'],
        },
        {
          name: 'CallLog_agent_type_idx',
          fields: ['agent_type'],
        },
        {
          name: 'CallLog_agent_id_idx',
          fields: ['agent_id'],
        },
        {
          name: 'CallLog_bot_id_idx',
          fields: ['bot_id'],
        },
        {
          name: 'CallLog_lead_id_idx',
          fields: ['lead_id'],
        },
        {
          name: 'CallLog_scorecard_id_idx',
          fields: ['scorecard_id'],
        },
        {
          name: 'CallLog_campaign_id_idx',
          fields: ['campaign_id'],
        },
        {
          name: 'CallLog_language_id_idx',
          fields: ['language_id'],
        },
        {
          name: 'CallLog_wrapup_code_id_idx',
          fields: ['wrapup_code_id'],
        },
        {
          name: 'CallLog_scoring_status_idx',
          fields: ['scoring_status'],
        },
        {
          name: 'CallLog_status_idx',
          fields: ['status'],
        },
      ],
    }
  );

  return CallLog;
};
