# Sales Record Management System (SRMS)

## Structure
- `backend-project/` — Node.js + Express + MySQL REST API
- `frontend-project/` — React.js + Vite + Tailwind CSS

## ERD (Entity Relationship Diagram)

```
+------------------+          +------------------+          +------------------+
|     CUSTOMER     |          |       SALE       |          |     PRODUCT      |
+------------------+          +------------------+          +------------------+
| PK customerNumber|1--------*| PK invoiceNumber |*--------1| PK productCode   |
|    firstName     |          |    salesDate     |          |    productName   |
|    lastName      |          |    paymentMethod |          |    quantitySold  |
|    telephone     |          |    totalAmountPaid|         |    unitPrice     |
|    address       |          | FK customerNumber|          +------------------+
+------------------+          | FK productCode   |
                              +------------------+

Cardinalities:
- One Customer makes Many Sales (1:N)
- One Product appears in Many Sales (1:N)
```

## Setup
1. Start MySQL and import `backend-project/database.sql`
2. Backend: `cd backend-project && npm install && npm start`
3. Frontend: `cd frontend-project && npm install && npm run dev`
4. Login: admin / admin123

## Features
- Customer/Product/Sales forms (Insert)
- Sales: full CRUD (Create, Read, Update, Delete)
- Daily, Weekly, Monthly reports
- JWT authentication
- Responsive Tailwind UI
