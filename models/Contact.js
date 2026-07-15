const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('./db');

class Contact extends Model {}

Contact.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    firstName: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    lastName: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    phone: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: 'phone_tenant_unique',
    },
    company: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    type: {
      type: DataTypes.STRING,
      allowNull: true, // Lead, Customer, Guest
    },
    email: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    website: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    statusId: {
      type: DataTypes.STRING,
      allowNull: true, // 3373, 3374, etc.
    },
    sourceId: {
      type: DataTypes.STRING,
      allowNull: true, // 1381, 1382, etc.
    },
    assignedToId: {
      type: DataTypes.UUID,
      allowNull: true,
    },
    groupIds: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      defaultValue: [],
    },
    optedOut: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    tags: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      defaultValue: [],
    },
    status: {
      type: DataTypes.ENUM('Active', 'OptedOut', 'Blocked'),
      defaultValue: 'Active',
      allowNull: false,
    },
    tenantId: {
      type: DataTypes.UUID,
      allowNull: true,
      unique: 'phone_tenant_unique',
    },
  },
  {
    sequelize,
    modelName: 'Contact',
    tableName: 'contacts',
    timestamps: true,
  }
);

module.exports = Contact;
