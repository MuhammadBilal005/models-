module.exports = (sequelize, DataTypes) => {
  const IVRNodes = sequelize.define(
    'IVRNodes',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      flow_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'IVRFlow',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      parent_node: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'IVRNodes',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      name: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      max_attempt: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 3,
      },
      timeout: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 10,
        comment: 'Timeout in seconds',
      },
      timeout_action: {
        type: DataTypes.ENUM('repeat', 'transfer', 'hangup', 'goto_node'),
        allowNull: true,
        defaultValue: 'repeat',
      },
      invalid_input_action: {
        type: DataTypes.ENUM('repeat', 'transfer', 'hangup', 'goto_node'),
        allowNull: true,
        defaultValue: 'repeat',
      },
      destination: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      prompt_id: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      node_type: {
        type: DataTypes.ENUM(
          'menu',
          'input',
          'transfer',
          'hangup',
          'hold',
          'announcement'
        ),
        allowNull: false,
        defaultValue: 'menu',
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
      tableName: 'IVRNodes',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'IVRNodes_flow_id_idx',
          fields: ['flow_id'],
        },
        {
          name: 'IVRNodes_parent_node_idx',
          fields: ['parent_node'],
        },
        {
          name: 'IVRNodes_node_type_idx',
          fields: ['node_type'],
        },
        {
          name: 'IVRNodes_status_idx',
          fields: ['status'],
        },
      ],
    }
  );

  return IVRNodes;
};
