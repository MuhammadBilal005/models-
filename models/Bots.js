'use strict';

module.exports = (sequelize, DataTypes) => {
  const Bots = sequelize.define(
    'Bots',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      department_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Departments',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT',
      },
      created_by: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Users',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      name: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      voice_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'Voices',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      number_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'Numbers',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      knowledge_base: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      model: {
        type: DataTypes.ENUM(
          'gpt-3.5-turbo',
          'gpt-4',
          'claude-3',
          'llama-2',
          'custom'
        ),
        allowNull: false,
        defaultValue: 'gpt-3.5-turbo',
      },
      provider: {
        type: DataTypes.ENUM('openai', 'anthropic', 'meta', 'google', 'custom'),
        allowNull: false,
        defaultValue: 'openai',
      },
      temperature: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 7,
        validate: {
          min: 0,
          max: 20,
        },
        comment:
          'Temperature value (0-20, represents 0.0-2.0 with 10x multiplier)',
      },
      status: {
        type: DataTypes.ENUM('active', 'inactive', 'training', 'maintenance'),
        allowNull: false,
        defaultValue: 'inactive',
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
      tableName: 'Bots',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'Bots_department_id_idx',
          fields: ['department_id'],
        },
        {
          name: 'Bots_created_by_idx',
          fields: ['created_by'],
        },
        {
          name: 'Bots_voice_id_idx',
          fields: ['voice_id'],
        },
        {
          name: 'Bots_number_id_idx',
          fields: ['number_id'],
        },
        {
          name: 'Bots_status_idx',
          fields: ['status'],
        },
        {
          name: 'Bots_name_idx',
          fields: ['name'],
        },
      ],
    }
  );

  Bots.associate = function (models) {
    // Bots belongs to Department
    Bots.belongsTo(models.Departments, {
      foreignKey: 'department_id',
      as: 'department',
    });

    // Bots belongs to User (created_by)
    Bots.belongsTo(models.Users, {
      foreignKey: 'created_by',
      as: 'creator',
    });

    // Bots belongs to Voice
    Bots.belongsTo(models.Voices, {
      foreignKey: 'voice_id',
      as: 'voice',
    });

    // Bots belongs to Number (optional)
    Bots.belongsTo(models.Numbers, {
      foreignKey: 'number_id',
      as: 'number',
    });

    // Bots has many Campaigns
    Bots.hasMany(models.Campaigns, {
      foreignKey: 'bot_id',
      as: 'campaigns',
    });

    // Bots has many BotConfigurations
    Bots.hasMany(models.BotConfiguration, {
      foreignKey: 'bot_id',
      as: 'configurations',
    });

    // Bots has many BotDocuments
    Bots.hasMany(models.BotDocument, {
      foreignKey: 'bot_id',
      as: 'documents',
    });

    // Bots many-to-many with Functions through BotFunction
    Bots.belongsToMany(models.Functions, {
      through: models.BotFunction,
      foreignKey: 'bot_id',
      otherKey: 'function_id',
      as: 'functions',
    });
  };

  return Bots;
};
