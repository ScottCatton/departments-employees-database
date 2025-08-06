CREATE DATABASE companydb;

USE companydb;
-- Step 1
CREATE TABLE departments(
    id int primary key auto_increment,
    department_name varchar(50)
);
-- Step 1 query
SELECT * FROM departments;
-- Step 2
CREATE TABLE employees(
    id int primary key auto_increment,
    name varchar(50),
    department_id int,
    foreign key (department_id) references departments(id) on delete CASCADE on update CASCADE
);
-- Step 2 query
SELECT * FROM employees;
-- Step 3
INSERT INTO departments (department_name) VALUES ("IT"), ("Sales"), ("Marketing");
INSERT INTO employees (name, department_id) VALUES
("Thing 1",1),
("Thing 2",2),
("Cat Inthehat",3);
-- Step 3 query
SELECT * FROM departments;
SELECT * FROM employees;
-- Step 4
ALTER TABLE employees
ADD salary double not null;
-- Step 4 query
SELECT * FROM employees;
-- Step 5
DELETE FROM departments;
-- Step 5 query
SELECT * FROM employees;
SELECT * FROM departments;
