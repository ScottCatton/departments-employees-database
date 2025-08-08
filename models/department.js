const { Sequelize, DataTypes } = require("sequelize");
// import sequelize connection
const sequelize = require("../configurations/config");
const Employee = require("./employee");

const Department = sequelize.define(
  "Department",
  {
    id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true,
      autoIncrement: true,
    },
    department_name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
  },
  {
    // other model options would go here
    timestamps: false,
  }
);
Department.hasMany(Employee, {
  foreignKey: "department_id",
  onUpdate: "CASCADE",
  onDelete: "CASCADE",
});

module.exports = Department;
