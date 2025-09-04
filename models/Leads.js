'use strict';

module.exports = (sequelize, DataTypes) => {
  const Leads = sequelize.define(
    'Leads',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      list_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'LeadsList',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      campaign_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'Campaigns',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      sources: {
        type: DataTypes.ENUM('in', 'out'),
        allowNull: false,
      },
      number: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      title: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      full_name: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      address: {
        type: DataTypes.JSON,
        allowNull: true,
      },
      cnic: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      phone_number: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      language: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      dob: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      status: {
        type: DataTypes.ENUM(
          'active',
          'inactive',
          'contacted',
          'qualified',
          'converted',
          'do_not_call'
        ),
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
      tableName: 'Leads',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'Leads_list_id_idx',
          fields: ['list_id'],
        },
        {
          name: 'Leads_campaign_id_idx',
          fields: ['campaign_id'],
        },
        {
          name: 'Leads_sources_idx',
          fields: ['sources'],
        },
        {
          name: 'Leads_number_idx',
          fields: ['number'],
        },
        {
          name: 'Leads_phone_number_idx',
          fields: ['phone_number'],
        },
        {
          name: 'Leads_status_idx',
          fields: ['status'],
        },
        {
          name: 'Leads_email_idx',
          fields: ['email'],
        },
      ],
    }
  );

  Leads.associate = function (models) {
    // Leads belongs to LeadsList
    Leads.belongsTo(models.LeadsList, {
      foreignKey: 'list_id',
      as: 'leadList',
    });

    // Leads belongs to Campaign
    Leads.belongsTo(models.Campaigns, {
      foreignKey: 'campaign_id',
      as: 'campaign',
    });
  };

  return Leads;
};
