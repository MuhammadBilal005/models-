module.exports = (sequelize, DataTypes) => {
  const CampaignsLeadsList = sequelize.define(
    'CampaignsLeadsList',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      campaigns_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Campaigns',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      lead_list_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'LeadsList',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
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
      tableName: 'CampaignsLeadsList',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'CampaignsLeadsList_campaigns_id_idx',
          fields: ['campaigns_id'],
        },
        {
          name: 'CampaignsLeadsList_lead_list_id_idx',
          fields: ['lead_list_id'],
        },
        {
          name: 'CampaignsLeadsList_status_idx',
          fields: ['status'],
        },
        {
          name: 'CampaignsLeadsList_campaigns_lead_list_idx',
          fields: ['campaigns_id', 'lead_list_id'],
          unique: true,
        },
      ],
    }
  );

  return CampaignsLeadsList;
};
