module.exports = (sequelize, DataTypes) => {
  const Scorecards = sequelize.define(
    'Scorecards',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      name: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      instructions: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      outcome_label: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      total_score_outcome: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
      },
      total_score_threshold: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      language: {
        type: DataTypes.ENUM('english', 'urdu'),
        allowNull: true,
        defaultValue: 'english',
      },
      status: {
        type: DataTypes.ENUM('active', 'inactive'),
        allowNull: false,
        defaultValue: 'active',
      },
      agent_type: {
        type: DataTypes.ENUM('agent', 'human', 'hybrid'),
        allowNull: true,
        defaultValue: null,
      },
      created_on: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      updated_on: {
        type: DataTypes.DATE,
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
      tableName: 'Scorecards',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'Scorecards_name_idx',
          fields: ['name'],
        },
        {
          name: 'Scorecards_status_idx',
          fields: ['status'],
        },
        {
          name: 'Scorecards_language_idx',
          fields: ['language'],
        },
        {
          name: 'Scorecards_total_score_outcome_idx',
          fields: ['total_score_outcome'],
        },
        {
          name: 'Scorecards_total_score_threshold_idx',
          fields: ['total_score_threshold'],
        },
        {
          name: 'Scorecards_agent_type_idx',
          fields: ['agent_type'],
        },
      ],
    }
  );

  return Scorecards;
};
