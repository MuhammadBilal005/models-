module.exports = (sequelize, DataTypes) => {
  const UserBreaks = sequelize.define(
    'UserBreaks',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      attendance_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Attendance',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      start_time: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      end_time: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      break_type: {
        type: DataTypes.ENUM('break', 'system', 'ideal'),
        allowNull: false,
        defaultValue: 'break',
      },
      status: {
        type: DataTypes.ENUM('active', 'inactive'),
        allowNull: false,
        defaultValue: 'active',
      },
      comments: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      duration: {
        type: DataTypes.INTEGER,
        allowNull: true,
        comment: 'Duration in minutes',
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
      tableName: 'UserBreaks',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'UserBreaks_attendance_id_idx',
          fields: ['attendance_id'],
        },
        {
          name: 'UserBreaks_break_type_idx',
          fields: ['break_type'],
        },
        {
          name: 'UserBreaks_status_idx',
          fields: ['status'],
        },
        {
          name: 'UserBreaks_start_time_idx',
          fields: ['start_time'],
        },
        {
          name: 'UserBreaks_end_time_idx',
          fields: ['end_time'],
        },
      ],
    }
  );

  return UserBreaks;
};
