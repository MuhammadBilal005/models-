const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('./db');

class TenantPlanPermission extends Model {}

TenantPlanPermission.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    tenantId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    permissionId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: 'TenantPlanPermission',
    tableName: 'tenant_plan_permissions',
    timestamps: true,
  }
);

module.exports = TenantPlanPermission;
