# Supply Chain Management System (SCMS)

Folder: `FirstName_LastName_National_Practical_Exam_2026`

## Structure
- `backend-project/` — Node.js + Express + MySQL
- `frontend-project/` — React.js (Vite) + Tailwind CSS + Axios + React Router

## 1. Database setup (MySQL)
```bash
mysql -u root -p < backend-project/db/scms.sql
```
This creates the **SCMS** database with `Supplier`, `Shipment`, `Delivery`, `Users` tables.
A default user is inserted: **admin / admin123**.

Edit your MySQL password in `backend-project/db/connection.js`.

## 2. Backend
```bash
cd backend-project
npm install
npm start          # http://localhost:5000
```

## 3. Frontend
```bash
cd frontend-project
npm install
npm run dev        # http://localhost:3000
```

## Features
- Login / Logout + Register account
- **Supplier** form — Insert + list
- **Shipment** form — Insert, Update, Delete, Retrieve (full CRUD)
- **Delivery** form — Insert, Update, Delete, Retrieve (full CRUD)
- **Reports** — Daily / Weekly / Monthly for supplier, shipment, delivery
- Responsive Tailwind UI with mobile menu

## ERD (entities & relationships)

```
Supplier (1) ───< (M) Shipment (1) ───< (M) Delivery

Supplier
  PK supplierCode
     supplierName, telephone, address, email

Shipment
  PK shipmentNumber
     shipmentDate, shipmentStatus, destination
  FK supplierCode -> Supplier.supplierCode

Delivery
  PK deliveryCode
     deliveryDate, quantityDelivered, deliveryStatus
  FK shipmentNumber -> Shipment.shipmentNumber
```

Cardinalities:
- One Supplier supplies many Shipments (1..M)
- One Shipment contains many Deliveries (1..M)

Draw the above in draw.io / Lucidchart / Edraw Max using crow's-foot notation.
