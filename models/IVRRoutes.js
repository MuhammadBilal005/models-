module.exports = (sequelize, DataTypes) => {
  const IVRRoutes = sequelize.define(
    'IVRRoutes',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      node_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'IVRNodes',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      keypress: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      route_type: {
        type: DataTypes.ENUM(
          'transfer',
          'queue',
          'agent',
          'node',
          'hangup',
          'voicemail'
        ),
        allowNull: false,
      },
      destination_value: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      ring_to_number: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      agent_assignment: {
        type: DataTypes.ENUM(
          'specific',
          'round_robin',
          'longest_idle',
          'random'
        ),
        allowNull: true,
      },
      agent_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'Users',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      place_on_hold: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
      },
      hold_music_id: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      whisper_message: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
      },
      first_time_whisper: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
        defaultValue: false,
      },
      whisper_prompt_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
          model: 'IVRPrompts',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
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
      tableName: 'IVRRoutes',
      freezeTableName: true,
      timestamps: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          name: 'IVRRoutes_node_id_idx',
          fields: ['node_id'],
        },
        {
          name: 'IVRRoutes_keypress_idx',
          fields: ['keypress'],
        },
        {
          name: 'IVRRoutes_route_type_idx',
          fields: ['route_type'],
        },
        {
          name: 'IVRRoutes_agent_id_idx',
          fields: ['agent_id'],
        },
        {
          name: 'IVRRoutes_status_idx',
          fields: ['status'],
        },
        {
          name: 'IVRRoutes_node_keypress_idx',
          fields: ['node_id', 'keypress'],
          unique: true,
        },
      ],
    }
  );

  return IVRRoutes;
};
