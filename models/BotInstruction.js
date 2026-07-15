const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('./db');

class BotInstruction extends Model {}

BotInstruction.init({
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  tenantId: {
    type: DataTypes.UUID,
    allowNull: false,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'Bot Assistant',
  },
  instruction: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
}, {
  sequelize,
  modelName: 'BotInstruction',
  tableName: 'bot_instructions',
  timestamps: true,
});

module.exports = BotInstruction;
