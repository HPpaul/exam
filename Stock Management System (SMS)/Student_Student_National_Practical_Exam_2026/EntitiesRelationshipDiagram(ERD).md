# Entities Relationship Diagram (ERD) - Stock Management System

This diagram represents the data structure and relationships for the Stock Management System (SMS).

```mermaid
erDiagram
    PRODUCT ||--o{ STOCK_TRANSACTION : "recorded in"
    WAREHOUSE ||--o{ STOCK_TRANSACTION : "stored in"
    
    PRODUCT {
        string productCode PK "Unique identifier for product"
        string productName "Name of the product"
        string category "Product category"
        int quantityInStock "Current stock level"
        decimal unitPrice "Price per unit"
        string supplierName "Name of the supplier"
        date dateReceived "Date product was received"
    }
    
    WAREHOUSE {
        string warehouseCode PK "Unique identifier for warehouse"
        string warehouseName "Name of the warehouse"
        string warehouseLocation "Physical location"
    }
    
    STOCK_TRANSACTION {
        int transactionID PK "Auto-increment ID"
        date transactionDate "Date of movement"
        int quantityMoved "Amount moved"
        string transactionType "Stock In or Stock Out"
        string productCode FK "Reference to Product"
        string warehouseCode FK "Reference to Warehouse"
    }
```

### Relationship Details:

1.  **Product to StockTransaction (1:N)**:
    *   **Cardinality**: One product can have zero or many transactions.
    *   **Description**: A product's stock level is modified by multiple transactions over time. The `productCode` acts as the Foreign Key in the transaction table.

2.  **Warehouse to StockTransaction (1:N)**:
    *   **Cardinality**: One warehouse can be associated with zero or many transactions.
    *   **Description**: A warehouse serves as the location for multiple stock movements. The `warehouseCode` acts as the Foreign Key in the transaction table.

### Symbols Used:
- **||--o{**: One-to-Many relationship (Mandatory One to Optional Many).
- **PK**: Primary Key.
- **FK**: Foreign Key.
