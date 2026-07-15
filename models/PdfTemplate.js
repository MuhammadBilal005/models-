const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('./db');

class PdfTemplate extends Model {}

PdfTemplate.init(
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
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    htmlContent: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    headerContent: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    footerContent: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: 'PdfTemplate',
    tableName: 'PdfTemplates',
    timestamps: true,
  }
);

module.exports = PdfTemplate;
