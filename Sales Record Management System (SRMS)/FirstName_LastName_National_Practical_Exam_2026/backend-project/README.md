# SRMS Backend

## Setup
1. `npm install`
2. Copy `.env.example` to `.env` and fill credentials.
3. Import database: `mysql -u root -p < database.sql`
4. `npm start`

## Default login
- username: `admin`
- password: `admin123`

## Endpoints
- POST /api/auth/login
- GET/POST /api/customers
- GET/POST /api/products
- GET/POST/PUT/DELETE /api/sales
- GET /api/reports/daily|weekly|monthly
