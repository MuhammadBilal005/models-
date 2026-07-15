const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('./db');

/**
 * UserPermission — unified user-level permission override table.
 *
 * Replaces the old split `UserPermissionGrant` + `UserPermissionRevocation` tables.
 *
 * type = 'grant'  → this user gets this permission IN ADDITION to their role permissions
 * type = 'revoke' → this user loses this permission EVEN IF their role has it
 *
 * Permission resolution order (in rbacMiddleware):
 *   1. Collect all permissions from all the user's roles
 *   2. Add 'grant' overrides
 *   3. Remove 'revoke' overrides
 */
class UserPermission extends Model {}

UserPermission.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
    },
    tenantId: {
      type: DataTypes.UUID,
      allowNull: true,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    permissionId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    type: {
      type: DataTypes.ENUM('grant', 'revoke'),
      allowNull: false,
    },
    grantedBy: {
      type: DataTypes.UUID,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: 'UserPermission',
    tableName: 'user_permissions',
    timestamps: true,
  }
);

module.exports = UserPermission;
