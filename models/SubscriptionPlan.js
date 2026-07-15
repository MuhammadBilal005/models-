const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('./db');

class SubscriptionPlan extends Model {}

SubscriptionPlan.init({
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0.00,
  },
  billingCycle: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'monthly', // 'monthly', 'yearly', 'once', 'pay_as_you_go'
  },
  features: {
    type: DataTypes.JSON,
    allowNull: true,
    defaultValue: [],
  },
  maxUsers: {
    type: DataTypes.INTEGER,
    allowNull: true, // null means unlimited
  },
  maxContacts: {
    type: DataTypes.INTEGER,
    allowNull: true, // null means unlimited
  },
  maxCampaigns: {
    type: DataTypes.INTEGER,
    allowNull: true, // null means unlimited
  },
  isDefault: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false,
  },
  active: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true,
  }
}, {
  sequelize,
  modelName: 'SubscriptionPlan',
  tableName: 'subscription_plans',
  timestamps: true,
});

module.exports = SubscriptionPlan;
