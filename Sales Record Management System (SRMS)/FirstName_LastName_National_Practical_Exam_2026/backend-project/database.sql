-- SRMS Database Schema
CREATE DATABASE IF NOT EXISTS SRMS;
USE SRMS;

CREATE TABLE IF NOT EXISTS Customer (
  customerNumber INT AUTO_INCREMENT PRIMARY KEY,
  firstName VARCHAR(50) NOT NULL,
  lastName VARCHAR(50) NOT NULL,
  telephone VARCHAR(20),
  address VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS Product (
  productCode INT AUTO_INCREMENT PRIMARY KEY,
  productName VARCHAR(100) NOT NULL,
  quantitySold INT DEFAULT 0,
  unitPrice DECIMAL(10,2) NOT NULL
);

CREATE TABLE IF NOT EXISTS Sale (
  invoiceNumber INT AUTO_INCREMENT PRIMARY KEY,
  salesDate DATE NOT NULL,
  paymentMethod VARCHAR(30) NOT NULL,
  totalAmountPaid DECIMAL(10,2) NOT NULL,
  customerNumber INT,
  productCode INT,
  FOREIGN KEY (customerNumber) REFERENCES Customer(customerNumber) ON DELETE SET NULL,
  FOREIGN KEY (productCode) REFERENCES Product(productCode) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS Users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL
);

-- Default admin user: username=admin, password=admin123 (bcrypt hash)
INSERT IGNORE INTO Users (username, password) VALUES
('admin', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy');
