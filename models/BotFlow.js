const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('./db');

class BotFlow extends Model {}

BotFlow.init({
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  tenantId: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'New Bot Flow',
  },
  flowData: {
    type: DataTypes.JSONB,
    allowNull: false,
    defaultValue: { nodes: [], edges: [] },
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
}, {
  sequelize,
  modelName: 'BotFlow',
  tableName: 'bot_flows',
  timestamps: true,
});

module.exports = BotFlow;
