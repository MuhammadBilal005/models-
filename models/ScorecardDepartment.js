'use strict';

module.exports = (sequelize, DataTypes) => {
  const ScorecardDepartment = sequelize.define(
    'ScorecardDepartment',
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
        onDelete: 'CASCADE',
      },
      scorecard_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Scorecards',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      created_by: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'Users',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      updated_by: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'Users',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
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
      tableName: 'ScorecardDepartment',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'scorecardDepartment_department_id_idx',
          fields: ['department_id'],
        },
        {
          name: 'scorecardDepartment_scorecard_id_idx',
          fields: ['scorecard_id'],
        },
        {
          name: 'scorecardDepartment_department_scorecard_unique_idx',
          fields: ['department_id', 'scorecard_id'],
          unique: true,
        },
        {
          name: 'scorecardDepartment_created_by_idx',
          fields: ['created_by'],
        },
        {
          name: 'scorecardDepartment_updated_by_idx',
          fields: ['updated_by'],
        },
      ],
    }
  );

  // Define associations
  ScorecardDepartment.associate = models => {
    ScorecardDepartment.belongsTo(models.Departments, {
      foreignKey: 'department_id',
      as: 'department',
    });

    ScorecardDepartment.belongsTo(models.Scorecards, {
      foreignKey: 'scorecard_id',
      as: 'scorecard',
    });

    ScorecardDepartment.belongsTo(models.Users, {
      foreignKey: 'created_by',
      as: 'createdByUser',
    });

    ScorecardDepartment.belongsTo(models.Users, {
      foreignKey: 'updated_by',
      as: 'updatedByUser',
    });
  };

  return ScorecardDepartment;
};
