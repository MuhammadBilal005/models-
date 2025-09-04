module.exports = (sequelize, DataTypes) => {
  const ConversationMessage = sequelize.define(
    'ConversationMessage',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      call_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'CallLog',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      message: {
        type: DataTypes.STRING(225),
        allowNull: false,
      },
      speaker: {
        type: DataTypes.STRING(225),
        allowNull: false,
      },
      timestamp: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      status: {
        type: DataTypes.ENUM('active', 'inactive'),
        allowNull: false,
        defaultValue: 'active',
      },
      created_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
      updated_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      tableName: 'ConversationMessage',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'ConversationMessage_call_id_idx',
          fields: ['call_id'],
        },
        {
          name: 'ConversationMessage_speaker_idx',
          fields: ['speaker'],
        },
        {
          name: 'ConversationMessage_timestamp_idx',
          fields: ['timestamp'],
        },
        {
          name: 'ConversationMessage_status_idx',
          fields: ['status'],
        },
      ],
    }
  );

  return ConversationMessage;
};
