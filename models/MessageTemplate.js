const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('./db');

class MessageTemplate extends Model {}

MessageTemplate.init({
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  metaTemplateId: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  language: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  status: {
    type: DataTypes.STRING,
    allowNull: false, // APPROVED, REJECTED, PENDING
  },
  category: {
    type: DataTypes.STRING,
    allowNull: true, // MARKETING, UTILITY, AUTHENTICATION
  },
  components: {
    type: DataTypes.JSON,
    defaultValue: [],
  },
  tenantId: {
    type: DataTypes.UUID,
    allowNull: true,
  },
  pdfTemplateId: {
    type: DataTypes.UUID,
    allowNull: true,
  }
}, {
  sequelize,
  modelName: 'MessageTemplate',
  tableName: 'message_templates',
  timestamps: true,
});

module.exports = MessageTemplate;
