const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('./db');

class TenantDefaultPermission extends Model {}

TenantDefaultPermission.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
    },
    permissionId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'platform_permissions',
        key: 'id'
      }
    },
    plan: {
      type: DataTypes.ENUM('free', 'pro', 'enterprise'),
      allowNull: false,
      defaultValue: 'free'
    },
    updatedBy: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'users',
        key: 'id'
      }
    }
  },
  {
    sequelize,
    modelName: 'TenantDefaultPermission',
    tableName: 'tenant_default_permissions',
    timestamps: true,
  }
);

module.exports = TenantDefaultPermission;