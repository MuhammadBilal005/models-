const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('./db');

class AuditLog extends Model {}

AuditLog.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
      allowNull: false,
    },
    tenantId: {
      type: DataTypes.UUID,
      allowNull: true, // Some logs (system) might not have tenantId
    },
    actorId: {
      type: DataTypes.UUID,
      allowNull: true, // System actions might not have an actor
    },
    entityName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    entityId: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    action: {
      type: DataTypes.STRING, // CREATE, UPDATE, DELETE
      allowNull: false,
    },
    changes: {
      type: DataTypes.JSONB, // { before: {...}, after: {...} }
      allowNull: true,
    },
    endpoint: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    method: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    ipAddress: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    userAgent: {
      type: DataTypes.STRING,
      allowNull: true,
    }
  },
  {
    sequelize,
    modelName: 'AuditLog',
    tableName: 'audit_logs',
    timestamps: true,
  }
);

module.exports = AuditLog;