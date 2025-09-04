module.exports = (sequelize, DataTypes) => {
  const IVRPrompts = sequelize.define(
    'IVRPrompts',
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
      prompt_type: {
        type: DataTypes.ENUM(
          'welcome',
          'menu',
          'hold',
          'error',
          'timeout',
          'goodbye',
          'whisper'
        ),
        allowNull: false,
      },
      name: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      prompt_url: {
        type: DataTypes.STRING(255),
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
      tableName: 'IVRPrompts',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'IVRPrompts_department_id_idx',
          fields: ['department_id'],
        },
        {
          name: 'IVRPrompts_prompt_type_idx',
          fields: ['prompt_type'],
        },
        {
          name: 'IVRPrompts_status_idx',
          fields: ['status'],
        },
        {
          name: 'IVRPrompts_name_idx',
          fields: ['name'],
        },
      ],
    }
  );

  return IVRPrompts;
};
