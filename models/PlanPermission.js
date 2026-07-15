const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('./db');

/**
 * PlanPermission — template defining which permissions a given plan tier unlocks.
 *
 * Renamed from TenantDefaultPermission for clarity:
 * - Old name suggested it was per-tenant (it wasn't — it was a global template)
 * - New name correctly reflects: "for plan X, these permissions are available"
 *
 * Used during tenant registration (authService) to populate the tenant's
 * TenantPlanPermission pool from the plan template.
 */
class PlanPermission extends Model {}

PlanPermission.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    plan: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    permissionId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: 'PlanPermission',
    tableName: 'plan_permissions',
    timestamps: true,
  }
);

module.exports = PlanPermission;
