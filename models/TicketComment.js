const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('./db');

class TicketComment extends Model {}

TicketComment.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    ticketId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'tickets',
        key: 'id',
      },
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    attachments: {
      type: DataTypes.JSON,
      defaultValue: [],
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: 'TicketComment',
    tableName: 'ticket_comments',
    timestamps: true,
  }
);

module.exports = TicketComment;
