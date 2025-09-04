module.exports = (sequelize, DataTypes) => {
  const PublicHolidays = sequelize.define(
    'PublicHolidays',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      title: {
        type: DataTypes.STRING(225),
        allowNull: false,
      },
      date: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      is_recurring: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      description: {
        type: DataTypes.TEXT,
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
      tableName: 'PublicHolidays',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'PublicHolidays_date_idx',
          fields: ['date'],
        },
        {
          name: 'PublicHolidays_status_idx',
          fields: ['status'],
        },
        {
          name: 'PublicHolidays_is_recurring_idx',
          fields: ['is_recurring'],
        },
        {
          name: 'PublicHolidays_title_idx',
          fields: ['title'],
        },
      ],
    }
  );

  return PublicHolidays;
};
