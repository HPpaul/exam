# Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    PRODUCT ||--o{ STOCK_TRANSACTION : "involved in"
    WAREHOUSE ||--o{ STOCK_TRANSACTION : "stored in"
    
    PRODUCT {
        string productCode PK
        string productName
        string category
        int quantityInStock
        decimal unitPrice
        string supplierName
        date dateReceived
    }
    
    WAREHOUSE {
        string warehouseCode PK
        string warehouseName
        string warehouseLocation
    }
    
    STOCK_TRANSACTION {
        int transactionID PK
        date transactionDate
        int quantityMoved
        string transactionType
        string productCode FK
        string warehouseCode FK
    }
```

## Relationships
- **Product to StockTransaction**: One-to-Many (1:N). A product can have multiple transactions (stock in, stock out).
- **Warehouse to StockTransaction**: One-to-Many (1:N). A warehouse can host multiple transactions.
- **StockTransaction**: Serves as the junction table connecting Products and Warehouses with details about movement.
