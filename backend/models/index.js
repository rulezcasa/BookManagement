const sequelize = require('../config/database');
const Book = require('./Book');

const BookModel = Book(sequelize, require('sequelize').DataTypes);

module.exports = {
  sequelize,
  Book: BookModel
};
