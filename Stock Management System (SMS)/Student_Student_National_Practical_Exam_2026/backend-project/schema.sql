CREATE DATABASE IF NOT EXISTS SMS;
USE SMS;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS Product (
    productCode VARCHAR(50) PRIMARY KEY,
    productName VARCHAR(255) NOT NULL,
    category VARCHAR(100),
    quantityInStock INT DEFAULT 0,
    unitPrice DECIMAL(10, 2),
    supplierName VARCHAR(255),
    dateReceived DATE
);

CREATE TABLE IF NOT EXISTS Warehouse (
    warehouseCode VARCHAR(50) PRIMARY KEY,
    warehouseName VARCHAR(255) NOT NULL,
    warehouseLocation VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS StockTransaction (
    transactionID INT AUTO_INCREMENT PRIMARY KEY,
    transactionDate DATE NOT NULL,
    quantityMoved INT NOT NULL,
    transactionType ENUM('Stock In', 'Stock Out') NOT NULL,
    productCode VARCHAR(50),
    warehouseCode VARCHAR(50),
    FOREIGN KEY (productCode) REFERENCES Product(productCode),
    FOREIGN KEY (warehouseCode) REFERENCES Warehouse(warehouseCode)
);

-- Seed a default user (password: admin123)
-- In a real app, this should be hashed. I'll handle hashing in the backend logic.
INSERT IGNORE INTO users (username, password) VALUES ('admin', '$2a$10$XOP9P9bJj8Z8.Y7X8X8X8.X8X8X8.X8X8X8.X8X8X8.X8X8X8'); 
