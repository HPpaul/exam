# Stock Management System (SMS)

This project is a web-based application developed for a National Practical Exam 2026.

## Project Structure
- `backend-project/`: Node.js Express server with MySQL integration.
- `frontend-project/`: React.js application with Tailwind CSS and Vite.
- `ERD.md`: Entity Relationship Diagram and documentation.

## Setup Instructions

### 1. Database Setup
- Ensure MySQL is running.
- Import the schema from `backend-project/schema.sql` into your MySQL instance.
- Update `backend-project/.env` with your database credentials if different from default (root/no password).

### 2. Backend Setup
- Navigate to `backend-project/`.
- Run `npm install`.
- Run `node index.js` or `npm run dev` (if nodemon is configured).
- Server runs on `http://localhost:5000`.

### 3. Frontend Setup
- Navigate to `frontend-project/`.
- Run `npm install`.
- Run `npm run dev`.
- Application runs on `http://localhost:3000`.

## Features
- **User Authentication**: Secure login system.
- **Product Management**: Add new products to the inventory.
- **Warehouse Management**: Track storage locations.
- **Stock Transactions**: Full CRUD operations for moving stock in and out.
- **Reports**: Daily, weekly, and monthly insights into stock levels and movements.
- **Responsive Design**: Built with Tailwind CSS for mobile and desktop compatibility.

## Credentials
- Default Admin Username: `admin`
- Default Admin Password: `admin123` (Note: Password hashing is implemented).
