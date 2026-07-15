const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('./db');

class Group extends Model {}

Group.init({
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  }
}, {
  sequelize,
  modelName: 'Group',
  tableName: 'groups',
  timestamps: true,
});

module.exports = Group;
