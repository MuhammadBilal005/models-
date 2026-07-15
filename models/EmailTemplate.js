const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('./db');

class EmailTemplate extends Model {}

EmailTemplate.init({
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  category: {
    type: DataTypes.STRING,
    allowNull: true,
    defaultValue: 'N/A',
  },
  type: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'tenant',
  },
  subject: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  body: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
  tenantId: {
    type: DataTypes.UUID,
    allowNull: true, // If null, it could be a system default template
  }
}, {
  sequelize,
  modelName: 'EmailTemplate',
  tableName: 'email_templates',
  timestamps: true,
});

module.exports = EmailTemplate;
