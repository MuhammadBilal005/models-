const { DataTypes } = require('sequelize');
const { sequelize } = require('./db');

const UserPermissionRevocation = sequelize.define('UserPermissionRevocation', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  permissionId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'platform_permissions',
      key: 'id'
    }
  },
  tenantId: {
    type: DataTypes.UUID,
    allowNull: true,
    references: {
      model: 'tenants',
      key: 'id'
    }
  }
}, {
  tableName: 'user_permission_revocations',
  timestamps: true,
  indexes: [
    {
      unique: true,
      fields: ['userId', 'permissionId'],
      name: 'unique_user_permission_revocation'
    }
  ]
});

module.exports = UserPermissionRevocation;
