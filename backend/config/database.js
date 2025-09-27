const { Sequelize } = require('sequelize');
require('dotenv').config();

const config = {
  host: process.env.DB_HOST || 'localhost',
  dialect: 'mysql',
  logging: false,
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  }
};

if (process.env.DB_SOCKET_PATH) {
  config.dialectOptions = {
    socketPath: process.env.DB_SOCKET_PATH
  };
}

const sequelize = new Sequelize(
  process.env.DB_NAME || 'book_db',
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD || '',
  config
);

module.exports = sequelize;
