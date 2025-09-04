module.exports = (sequelize, DataTypes) => {
  const Indicator = sequelize.define(
    'Indicator',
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
      status: {
        type: DataTypes.ENUM('active', 'inactive'),
        allowNull: false,
        defaultValue: 'active',
      },
      department_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'Departments',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      indicator_type: {
        type: DataTypes.ENUM('manual', 'LLM', 'keyword'),
        allowNull: false,
      },
      indicator_score_type: {
        type: DataTypes.ENUM(
          'pass/fail',
          'scale_0-3',
          'scale_0-5',
          'scale_0-10',
          'scale_0-100',
          'numeric'
        ),
        allowNull: false,
      },
      help_text: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      llm_config: {
        type: DataTypes.JSON,
        allowNull: true,
      },
      keyword_config: {
        type: DataTypes.JSON,
        allowNull: true,
      },
      draft_details: {
        type: DataTypes.JSON,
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
      tableName: 'Indicator',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'Indicator_name_idx',
          fields: ['name'],
        },
        {
          name: 'Indicator_status_idx',
          fields: ['status'],
        },
        {
          name: 'Indicator_department_id_idx',
          fields: ['department_id'],
        },
        {
          name: 'Indicator_indicator_type_idx',
          fields: ['indicator_type'],
        },
        {
          name: 'Indicator_indicator_score_type_idx',
          fields: ['indicator_score_type'],
        },
      ],
    }
  );

  return Indicator;
};
