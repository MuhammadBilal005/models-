'use strict';

module.exports = (sequelize, DataTypes) => {
  const LeadsList = sequelize.define(
    'LeadsList',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },

      created_by: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Users',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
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
      tableName: 'LeadsList',
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'LeadsList_created_by_idx',
          fields: ['created_by'],
        },
        {
          name: 'LeadsList_name_idx',
          fields: ['name'],
        },
        {
          name: 'LeadsList_status_idx',
          fields: ['status'],
        },
      ],
    }
  );

  LeadsList.associate = function (models) {
    // LeadsList belongs to User (created_by)
    LeadsList.belongsTo(models.Users, {
      foreignKey: 'created_by',
      as: 'creator',
    });

    // LeadsList has many Leads
    LeadsList.hasMany(models.Leads, {
      foreignKey: 'list_id',
      as: 'leads',
    });

    // LeadsList belongs to many Campaigns (through junction table)
    LeadsList.belongsToMany(models.Campaigns, {
      through: 'CampaignsLeadsList',
      foreignKey: 'lead_list_id',
      otherKey: 'campaigns_id',
      as: 'campaigns',
    });
  };

  return LeadsList;
};
