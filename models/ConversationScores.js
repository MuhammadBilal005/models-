module.exports = (sequelize, DataTypes) => {
  const ConversationScores = sequelize.define(
    'ConversationScores',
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
        onDelete: 'CASCADE',
      },
      scorecard_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Scorecards',
          key: 'scorecard_id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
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
      data: {
        type: DataTypes.JSON,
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
      tableName: 'Conversation_scores',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'Conversation_scores_department_id_idx',
          fields: ['department_id'],
        },
        {
          name: 'Conversation_scores_scorecard_id_idx',
          fields: ['scorecard_id'],
        },
        {
          name: 'Conversation_scores_call_id_idx',
          fields: ['call_id'],
        },
        {
          name: 'Conversation_scores_status_idx',
          fields: ['status'],
        },
      ],
    }
  );

  return ConversationScores;
};
