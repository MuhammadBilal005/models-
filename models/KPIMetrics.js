module.exports = (sequelize, DataTypes) => {
  const KPIMetrics = sequelize.define(
    'KPIMetrics',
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
      metric: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      metric_score: {
        type: DataTypes.INTEGER,
        allowNull: false,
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
      tableName: 'KPIMetrics',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'KPIMetrics_KPI_id_idx',
          fields: ['KPI_id'],
        },
        {
          name: 'KPIMetrics_status_idx',
          fields: ['status'],
        },
        {
          name: 'KPIMetrics_metric_idx',
          fields: ['metric'],
        },
      ],
    }
  );

  return KPIMetrics;
};
