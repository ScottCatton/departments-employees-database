const express = require("express");
const sequelize = require("./configurations/config");
var cors = require("cors");
// const mysql = require("mysql2");
const departmentRoutes = require("./routes/departments");
const employeeRoutes = require("./routes/employees");
const app = express();
app.use(cors());

app.use(
  express.urlencoded({
    extended: true, // parse nested objects within the request
  })
);
app.use(departmentRoutes);
app.use(employeeRoutes);
// authenticates the successful establishment of a connection, and handles the error otherwise using sequelize's .authenticate() method.
sequelize
  .authenticate()
  //.then() takes an anonymous (lambda expression) that contains the code you want to try and execute once authenticate() returns
  .then(() => {
    console.log("connection has been established successfully");
  })
  // if there is an error in the code attempted in the then statement, catch it here and decide what to do. In this case, log the error message.
  .catch((err) => {
    console.log(err);
  });

const Employee = require("./models/employee");
const Department = require("./models/department");

sequelize
  .sync()
  .then(() => {
    console.log("Connection has been established successfully.");
  })
  .catch((err) => {
    console.log("Error has occurred:\n" + err);
  });

// open port 3000 to listen on
app.listen(3000, () => {
  console.log("listening to port 3000");
});
