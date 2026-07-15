const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('./db');

class UserPermissionGrant extends Model {}

UserPermissionGrant.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
    },
    tenantId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    permissionId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    grantedBy: {
      type: DataTypes.UUID,
      allowNull: true,
    }
  },
  {
    sequelize,
    modelName: 'UserPermissionGrant',
    tableName: 'user_permission_grants',
    timestamps: true,
  }
);

module.exports = UserPermissionGrant;