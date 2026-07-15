const { Sequelize } = require('sequelize');
const { config } = require('../config/unifiedConfig');
const { logger } = require('../utils/logger');
const cls = require('cls-hooked');

const namespace = cls.createNamespace('wab2c-namespace');
Sequelize.useCLS(namespace);

const sequelize = new Sequelize(config.db.name, config.db.user, config.db.password, {
  host: config.db.host,
  port: config.db.port,
  dialect: 'postgres',
  logging: false,
  pool: {
    max: 10,        // max connections in pool
    min: 2,         // keep at least 2 alive (avoids cold-connect delay)
    acquire: 30000, // ms to wait before throwing error
    idle: 10000,    // ms a connection can sit idle before release
  },
});

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    logger.info('PostgreSQL connected successfully.');

    // ── DO NOT call sequelize.sync() here ────────────────────────────────────
    // This project uses Sequelize migrations (sequelize-cli db:migrate).
    // sync({ alter }) queries SHOW COLUMNS + SHOW INDEXES for every model on
    // every restart — with 30+ models that adds ~30 seconds of cold-start time.
    // Run `npx sequelize-cli db:migrate` manually when the schema changes.
    // ─────────────────────────────────────────────────────────────────────────

  } catch (error) {
    logger.error('Unable to connect to the database:', error);
    process.exit(1);
  }
};

module.exports = { sequelize, connectDB };

