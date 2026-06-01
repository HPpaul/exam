-- SCMS Database
CREATE DATABASE IF NOT EXISTS SCMS;
USE SCMS;

CREATE TABLE IF NOT EXISTS Supplier (
  supplierCode VARCHAR(20) PRIMARY KEY,
  supplierName VARCHAR(100) NOT NULL,
  telephone    VARCHAR(20),
  address      VARCHAR(200),
  email        VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS Shipment (
  shipmentNumber  VARCHAR(20) PRIMARY KEY,
  shipmentDate    DATE NOT NULL,
  shipmentStatus  VARCHAR(30) NOT NULL,
  destination     VARCHAR(150) NOT NULL,
  supplierCode    VARCHAR(20) NOT NULL,
  FOREIGN KEY (supplierCode) REFERENCES Supplier(supplierCode)
);

CREATE TABLE IF NOT EXISTS Delivery (
  deliveryCode      VARCHAR(20) PRIMARY KEY,
  deliveryDate      DATE NOT NULL,
  quantityDelivered INT NOT NULL,
  deliveryStatus    VARCHAR(30) NOT NULL,
  shipmentNumber    VARCHAR(20) NOT NULL,
  FOREIGN KEY (shipmentNumber) REFERENCES Shipment(shipmentNumber)
);

CREATE TABLE IF NOT EXISTS Users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL
);

-- Default user account (username: admin, password: admin123)
INSERT IGNORE INTO Users (username, password) VALUES ('admin', 'admin123');
