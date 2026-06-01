CREATE DATABASE IF NOT EXISTS EPMS;
USE EPMS;

CREATE TABLE IF NOT EXISTS Department (
  departmentCode VARCHAR(20) PRIMARY KEY,
  departmentName VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS Employee (
  employeeNumber VARCHAR(20) PRIMARY KEY,
  firstName VARCHAR(50) NOT NULL,
  lastName VARCHAR(50) NOT NULL,
  address VARCHAR(150),
  position VARCHAR(80),
  telephone VARCHAR(20),
  gender ENUM('Male','Female') NOT NULL,
  hiredDate DATE NOT NULL,
  departmentCode VARCHAR(20),
  FOREIGN KEY (departmentCode) REFERENCES Department(departmentCode)
);

CREATE TABLE IF NOT EXISTS Salary (
  salaryId INT AUTO_INCREMENT PRIMARY KEY,
  employeeNumber VARCHAR(20) NOT NULL,
  grossSalary DECIMAL(12,2) NOT NULL,
  totalDeduction DECIMAL(12,2) NOT NULL,
  netSalary DECIMAL(12,2) NOT NULL,
  monthOfPayment VARCHAR(20) NOT NULL,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (employeeNumber) REFERENCES Employee(employeeNumber)
);

CREATE TABLE IF NOT EXISTS Users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL
);

INSERT IGNORE INTO Users (username, password) VALUES ('admin', 'admin123');
