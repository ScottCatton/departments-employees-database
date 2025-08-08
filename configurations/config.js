const Sequelize = require("sequelize");

//When you create an instance of Sequelize, the arguments of the constructor should be:Database name, Username, Password, { Options object }.
const sequelize = new Sequelize("companydb", "root", "MyHock3yGod33!Sql", {
  host: "localhost",
  dialect: "mysql",
});

module.exports = sequelize;
