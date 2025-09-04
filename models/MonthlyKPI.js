module.exports = (sequelize, DataTypes) => {
  const MonthlyKPI = sequelize.define(
    'MonthlyKPI',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      KPI_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'KPIs',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Users',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      month: {
        type: DataTypes.ENUM(
          'january',
          'february',
          'march',
          'april',
          'may',
          'june',
          'july',
          'august',
          'september',
          'october',
          'november',
          'december'
        ),
        allowNull: false,
      },
      grade: {
        type: DataTypes.ENUM('A', 'B', 'C', 'D', 'F'),
        allowNull: false,
      },
      remarks: {
        type: DataTypes.STRING(11),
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
      tableName: 'Monthly_KPI',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'Monthly_KPI_KPI_id_idx',
          fields: ['KPI_id'],
        },
        {
          name: 'Monthly_KPI_user_id_idx',
          fields: ['user_id'],
        },
        {
          name: 'Monthly_KPI_month_idx',
          fields: ['month'],
        },
        {
          name: 'Monthly_KPI_status_idx',
          fields: ['status'],
        },
        {
          name: 'Monthly_KPI_user_month_idx',
          fields: ['user_id', 'month'],
          unique: false,
        },
      ],
    }
  );

  return MonthlyKPI;
};
