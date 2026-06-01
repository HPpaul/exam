# Employee Payroll Management System (EPMS)

## Structure
- `backend-project/` — Node.js + Express + MySQL REST API
- `frontend-project/` — React + Vite + Tailwind CSS + Axios
- `ERD/` — Entity Relationship Diagram (epms_erd.png) + database schema

## Setup

### 1. Database
Open MySQL and run:
```sql
SOURCE ERD/epms.sql;
```

### 2. Backend
```bash
cd backend-project
npm install
# edit config/db.js with your MySQL password
npm start         # http://localhost:5000
```

### 3. Frontend
```bash
cd frontend-project
npm install
npm run dev       # http://localhost:5173
```

## Default login
- username: `admin`
- password: `admin123`

## Features
- Insert Employee, Department, Salary
- Salary: full CRUD (Create, Read, Update, Delete)
- Reports: daily / weekly / monthly
- Responsive Tailwind UI
- JWT authentication
