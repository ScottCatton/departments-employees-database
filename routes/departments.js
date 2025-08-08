const router = require("express").Router();
const Department = require("../models/department");
const Employee = require("../models/employee");

router.get("/departments", (req, res) => {
  Department.findAll()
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

router.get("/departments/:id", (req, res) => {
  var id = parseInt(req.params.id);
  Department.findByPk(id, {
    include: Employee,
  })
    .then((department) => {
      if (!department) {
        res.status(404).send({
          message: "Department not found.",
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

router.post("/departments", (req, res) => {
  Department.create({
    department_name: req.body.department_name,
  })
    .then((department) => {
      res.status(201).send(task);
    })
    .catch((err) => {
      res.status(500).send({
        message: "Database connection failed.",
        error: err.stack,
      });
    });
});

router.patch("/departments/:id", (req, res) => {
  var id = parseInt(req.params.id);
  Department.findByPk(id)
    .then((department) => {
      if (!department) {
        res.status(404).send({
          message: "Department not found.",
        });
      }
      department.department_name = req.body.department_name;

      department
        .save()
        .then((department) => {
          res.status(200).send(department);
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

router.delete("/departments/:id", (req, res) => {
  var id = parseInt(req.params.id);
  Department.findByPk(id)
    .then((department) => {
      if (!department) {
        res.status(404).send({
          message: "Department not found.",
        });
      }

      // destroy the department
      department
        .destroy()
        .then((department) => {
          res.status(200).send(department);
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
