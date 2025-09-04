'use strict';

module.exports = (sequelize, DataTypes) => {
  const ScorecardIndicator = sequelize.define(
    'ScorecardIndicator',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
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
      indicator_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Indicator',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      is_required: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      allow_na: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      sign: {
        type: DataTypes.ENUM('positive', 'negative'),
        allowNull: true,
      },
      help_text: {
        type: DataTypes.TEXT,
        allowNull: true,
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
      tableName: 'ScorecardIndicator',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'scorecardIndicator_scorecard_id_idx',
          fields: ['scorecard_id'],
        },
        {
          name: 'scorecardIndicator_indicator_id_idx',
          fields: ['indicator_id'],
        },
        {
          name: 'scorecardIndicator_scorecard_indicator_unique_idx',
          fields: ['scorecard_id', 'indicator_id'],
          unique: true,
        },
        {
          name: 'scorecardIndicator_is_required_idx',
          fields: ['is_required'],
        },
        {
          name: 'scorecardIndicator_allow_na_idx',
          fields: ['allow_na'],
        },
        {
          name: 'scorecardIndicator_sign_idx',
          fields: ['sign'],
        },
      ],
    }
  );

  // Define associations
  ScorecardIndicator.associate = models => {
    ScorecardIndicator.belongsTo(models.Scorecards, {
      foreignKey: 'scorecard_id',
      as: 'scorecard',
    });

    ScorecardIndicator.belongsTo(models.Indicator, {
      foreignKey: 'indicator_id',
      as: 'indicator',
    });
  };

  return ScorecardIndicator;
};
