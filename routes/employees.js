const router = require("express").Router();
const Department = require("../models/department");
const Employee = require("../models/employee");

router.get("/employees", (req, res) => {
  Employee.findAll()
    .then((result) => {
      res.status(200).send(result);
    })
    .catch((err) => {
      res.status(500).send({
        message: "Database connection failed.",
        error: err.stack,
      });
    });
});

router.get("/employees/:id", (req, res) => {
  var id = parseInt(req.params.id);
  Employee.findByPk(id)
    .then((department) => {
      if (!department) {
        res.status(404).send({
          message: "Employee not found.",
        });
      }
      res.status(200).send(department);
    })
    .catch((err) => {
      res.status(500).send({
        message: "Database connection failed.",
        error: err.stack,
      });
    });
});

router.post("/employees", (req, res) => {
  Employee.create({
    name: req.body.name,
    department_id: req.body.department_id,
  })
    .then((employee) => {
      res.status(201).send(employee);
    })
    .catch((err) => {
      res.status(500).send({
        message: "Database connection failed.",
        error: err.stack,
      });
    });
});

router.patch("/employees/:id", (req, res) => {
  var id = parseInt(req.params.id);
  Employee.findByPk(id)
    .then((employee) => {
      if (!employee) {
        res.status(404).send({
          message: "Employee not found.",
        });
      }
      employee.name = req.body.name;
      employee.department_id = req.body.department_id;

      employee
        .save()
        .then((employee) => {
          res.status(200).send(employee);
        })
        .catch((err) => {
          res.status(500).send({
            message: "Database connection failed.",
            error: err.stack,
          });
        });
    })
    .catch((err) => {
      res.status(500).send({
        message: "Database connection failed.",
        error: err.stack,
      });
    });
});

router.delete("/employees/:id", (req, res) => {
  var id = parseInt(req.params.id);
  Employee.findByPk(id)
    .then((employee) => {
      if (!employee) {
        res.status(404).send({
          message: "Employee not found.",
        });
      }

      // destroy the department
      employee
        .destroy()
        .then((employee) => {
          res.status(200).send(employee);
        })
        .catch((err) => {
          res.status(500).send({
            message: "Database connection failed.",
            error: err.stack,
          });
        });
    })
    .catch((err) => {
      res.status(500).send({
        message: "Database connectioned failed.",
        error: err.stack,
      });
    });
});

module.exports = router;
