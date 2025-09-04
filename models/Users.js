'use strict';

module.exports = (sequelize, DataTypes) => {
  const Users = sequelize.define(
    'Users',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      title: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      first_name: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      last_name: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING(255),
        allowNull: false,
        unique: true,
      },
      img_url: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      dob: {
        type: DataTypes.DATEONLY,
        allowNull: true,
      },
      cnic: {
        type: DataTypes.STRING(255),
        allowNull: true,
        unique: true,
      },
      gender: {
        type: DataTypes.ENUM('male', 'female', 'other'),
        allowNull: true,
      },
      contact: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      password: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      role_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'Roles',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      designation_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'Designations',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      address: {
        type: DataTypes.JSON,
        allowNull: true,
      },
      joining_date: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      ending_date: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      created_by: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'Users',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      deleted_by: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'Users',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      status: {
        type: DataTypes.ENUM('active', 'inactive', 'suspended', 'terminated'),
        allowNull: false,
        defaultValue: 'active',
      },
      // Email verification fields
      emailVerificationToken: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      emailVerified: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      emailVerifiedAt: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      // Password reset fields
      resetPasswordToken: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      resetPasswordExpires: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      passwordChangedAt: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      // Fusion integration fields
      fusion_extension_uuid: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      fusion_agent_uuid: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      fusion_extension: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      fusion_agent: {
        type: DataTypes.STRING(255),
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
      tableName: 'Users',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'Users_email_unique',
          fields: ['email'],
          unique: true,
        },
        {
          name: 'Users_cnic_unique',
          fields: ['cnic'],
          unique: true,
        },
        {
          name: 'Users_role_id_idx',
          fields: ['role_id'],
        },
        {
          name: 'Users_designation_id_idx',
          fields: ['designation_id'],
        },
        {
          name: 'Users_status_idx',
          fields: ['status'],
        },
        {
          name: 'Users_created_by_idx',
          fields: ['created_by'],
        },
        {
          name: 'Users_deleted_by_idx',
          fields: ['deleted_by'],
        },
        {
          name: 'Users_email_verification_token_idx',
          fields: ['emailVerificationToken'],
        },
        {
          name: 'Users_reset_password_token_idx',
          fields: ['resetPasswordToken'],
        },
        {
          name: 'Users_fusion_extension_uuid_idx',
          fields: ['fusion_extension_uuid'],
        },
        {
          name: 'Users_fusion_agent_uuid_idx',
          fields: ['fusion_agent_uuid'],
        },
        {
          name: 'Users_fusion_extension_idx',
          fields: ['fusion_extension'],
        },
        {
          name: 'Users_fusion_agent_idx',
          fields: ['fusion_agent'],
        },
      ],
    }
  );

  // Instance methods
  Users.prototype.isActive = function () {
    return this.status === 'active';
  };

  Users.associate = function (models) {
    // Users has many UserCampaigns
    Users.hasMany(models.UserCampaigns, {
      foreignKey: 'user_id',
      as: 'userCampaigns',
    });

    // Users belongs to many Campaigns (through UserCampaigns)
    Users.belongsToMany(models.Campaigns, {
      through: models.UserCampaigns,
      foreignKey: 'user_id',
      otherKey: 'campaign_id',
      as: 'campaigns',
    });
  };

  return Users;
};
