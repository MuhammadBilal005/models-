module.exports = (sequelize, DataTypes) => {
  const Socials = sequelize.define(
    'Socials',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      campaign_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Campaigns',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      platform: {
        type: DataTypes.ENUM(
          'facebook',
          'twitter',
          'instagram',
          'linkedin',
          'whatsapp',
          'telegram',
          'youtube'
        ),
        allowNull: false,
      },
      access_token: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      refresh_token: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      social_id: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      redirect_url: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      connected: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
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
      tableName: 'Socials',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'Socials_campaign_id_idx',
          fields: ['campaign_id'],
        },
        {
          name: 'Socials_platform_idx',
          fields: ['platform'],
        },
        {
          name: 'Socials_status_idx',
          fields: ['status'],
        },
        {
          name: 'Socials_connected_idx',
          fields: ['connected'],
        },
        {
          name: 'Socials_campaign_platform_idx',
          fields: ['campaign_id', 'platform'],
          unique: true,
        },
      ],
    }
  );

  return Socials;
};
