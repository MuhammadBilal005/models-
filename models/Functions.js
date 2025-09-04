'use strict';

module.exports = (sequelize, DataTypes) => {
  const Functions = sequelize.define(
    'Functions',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      function_name: {
        type: DataTypes.STRING(255),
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
      tableName: 'Functions',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'Functions_function_name_idx',
          fields: ['function_name'],
        },
        {
          name: 'Functions_status_idx',
          fields: ['status'],
        },
        {
          name: 'Functions_function_name_unique',
          fields: ['function_name'],
          unique: true,
        },
      ],
    }
  );

  Functions.associate = function (models) {
    // Functions many-to-many with Bots through BotFunction
    Functions.belongsToMany(models.Bots, {
      through: models.BotFunction,
      foreignKey: 'function_id',
      otherKey: 'bot_id',
      as: 'bots',
    });
  };

  return Functions;
};
