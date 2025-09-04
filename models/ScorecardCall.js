'use strict';

module.exports = (sequelize, DataTypes) => {
  const ScorecardCall = sequelize.define(
    'ScorecardCall',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      call_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'CallLog',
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
      status: {
        type: DataTypes.ENUM(
          'scored',
          'unscored',
          'need_scorecard',
          'reviewed'
        ),
        allowNull: false,
        defaultValue: 'unscored',
      },
      final_score: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      sent_to_queue: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      rescore_status: {
        type: DataTypes.ENUM('rescore_1', 'rescore_2', 'scored_1', 'scored_2'),
        allowNull: true,
      },
      scored_by: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'Users',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      scored_on: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      reviewed_by: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'Users',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      reviewed_on: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      scoring_round: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 1,
      },
      audited_by: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'Users',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      audited_at: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      audited: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      created_by: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'Users',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      updated_by: {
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
      tableName: 'ScorecardCall',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'scorecardCall_call_id_idx',
          fields: ['call_id'],
        },
        {
          name: 'scorecardCall_scorecard_id_idx',
          fields: ['scorecard_id'],
        },
        {
          name: 'scorecardCall_call_scorecard_unique_idx',
          fields: ['call_id', 'scorecard_id'],
          unique: true,
        },
        {
          name: 'scorecardCall_status_idx',
          fields: ['status'],
        },
        {
          name: 'scorecardCall_final_score_idx',
          fields: ['final_score'],
        },
        {
          name: 'scorecardCall_sent_to_queue_idx',
          fields: ['sent_to_queue'],
        },
        {
          name: 'scorecardCall_rescore_status_idx',
          fields: ['rescore_status'],
        },
        {
          name: 'scorecardCall_scored_by_idx',
          fields: ['scored_by'],
        },
        {
          name: 'scorecardCall_reviewed_by_idx',
          fields: ['reviewed_by'],
        },
        {
          name: 'scorecardCall_created_by_idx',
          fields: ['created_by'],
        },
        {
          name: 'scorecardCall_updated_by_idx',
          fields: ['updated_by'],
        },
        {
          name: 'scorecardCall_scoring_round_idx',
          fields: ['scoring_round'],
        },
        {
          name: 'scorecardCall_audited_by_idx',
          fields: ['audited_by'],
        },
        {
          name: 'scorecardCall_audited_idx',
          fields: ['audited'],
        },
      ],
    }
  );

  // Define associations
  ScorecardCall.associate = models => {
    ScorecardCall.belongsTo(models.CallLog, {
      foreignKey: 'call_id',
      as: 'call',
    });

    ScorecardCall.belongsTo(models.Scorecards, {
      foreignKey: 'scorecard_id',
      as: 'scorecard',
    });

    ScorecardCall.belongsTo(models.Users, {
      foreignKey: 'scored_by',
      as: 'scoredByUser',
    });

    ScorecardCall.belongsTo(models.Users, {
      foreignKey: 'reviewed_by',
      as: 'reviewedByUser',
    });

    ScorecardCall.belongsTo(models.Users, {
      foreignKey: 'created_by',
      as: 'createdByUser',
    });

    ScorecardCall.belongsTo(models.Users, {
      foreignKey: 'updated_by',
      as: 'updatedByUser',
    });

    ScorecardCall.belongsTo(models.Users, {
      foreignKey: 'audited_by',
      as: 'auditedByUser',
    });
  };

  return ScorecardCall;
};
