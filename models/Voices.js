'use strict';

module.exports = (sequelize, DataTypes) => {
  const Voices = sequelize.define(
    'Voices',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      name: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      sample_url: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      status: {
        type: DataTypes.ENUM('active', 'inactive'),
        allowNull: false,
        defaultValue: 'active',
      },
      department_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'Departments',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      category: {
        type: DataTypes.ENUM('male', 'female'),
        allowNull: true,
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
      tableName: 'Voices',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'Voices_name_idx',
          fields: ['name'],
        },
        {
          name: 'Voices_status_idx',
          fields: ['status'],
        },
        {
          name: 'Voices_department_id_idx',
          fields: ['department_id'],
        },
      ],
    }
  );

  Voices.associate = function (models) {
    Voices.belongsTo(models.Departments, {
      foreignKey: 'department_id',
      as: 'department',
    });
  };

  return Voices;
};
