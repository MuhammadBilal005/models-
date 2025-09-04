'use strict';

module.exports = (sequelize, DataTypes) => {
  const UserDepartment = sequelize.define(
    'UserDepartment',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Users',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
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
      tableName: 'UserDepartment',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'UserDepartment_user_id_idx',
          fields: ['user_id'],
        },
        {
          name: 'UserDepartment_department_id_idx',
          fields: ['department_id'],
        },
        {
          name: 'UserDepartment_status_idx',
          fields: ['status'],
        },
        {
          name: 'UserDepartment_user_dept_unique',
          fields: ['user_id', 'department_id'],
          unique: true,
        },
      ],
    }
  );

  UserDepartment.associate = function (models) {
    if (models.Users) {
      UserDepartment.belongsTo(models.Users, {
        foreignKey: 'user_id',
        as: 'user',
      });
    }

    if (models.Departments) {
      UserDepartment.belongsTo(models.Departments, {
        foreignKey: 'department_id',
        as: 'department',
      });
    }
  };

  return UserDepartment;
};
