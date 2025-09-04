module.exports = (sequelize, DataTypes) => {
  const IndicatorScore = sequelize.define(
    'IndicatorScore',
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
      score_value: {
        type: DataTypes.STRING(255),
        allowNull: true,
        comment: 'The score value as a string representation',
      },
      score_value_raw: {
        type: DataTypes.TEXT,
        allowNull: true,
        comment: 'Raw score data from the scoring process',
      },
      score_value_float: {
        type: DataTypes.FLOAT,
        allowNull: true,
        comment: 'The score value as a float for numerical operations',
      },
      explanation: {
        type: DataTypes.TEXT,
        allowNull: true,
        comment: 'Explanation of how the score was calculated',
      },
      times: {
        type: DataTypes.JSON,
        allowNull: true,
        comment: 'Array of timestamps related to the scoring process',
      },
      message: {
        type: DataTypes.TEXT,
        allowNull: true,
        comment: 'Additional message or notes about the score',
      },
    },
    {
      tableName: 'IndicatorScore',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    }
  );

  return IndicatorScore;
};
