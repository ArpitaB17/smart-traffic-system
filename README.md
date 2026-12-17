# Smart Traffic Violation & E-Challan Management System

A MERN application starter for vehicle registration, traffic violation challans, payment records, officer accounts and dashboard analytics.

## Requirements
- Node.js 18+
- MongoDB local instance or MongoDB Atlas
- npm

## Setup

### 1. Backend
```bash
cd backend
npm install
```
Copy `.env.example` to `.env` and set `MONGO_URI`, `JWT_SECRET`, and optionally `ADMIN_EMAIL` / `ADMIN_PASSWORD`.

Seed the initial administrator:
```bash
npm run seed
```
Start the API:
```bash
npm run dev
```
API runs at `http://localhost:5000`.

### 2. Frontend
In another terminal:
```bash
cd frontend
npm install
```
Copy `.env.example` to `.env` if you need to change the API URL, then run:
```bash
npm run dev
```
Frontend runs at `http://localhost:5173`.

## Initial admin
By default, the seed script creates `admin@example.com` with password `ChangeMe123!`. Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in backend `.env` before running the seed script. Change these credentials before sharing or deploying.

## Main API routes
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET, POST /api/vehicles`
- `PUT /api/vehicles/:id`
- `GET /api/vehicles/:id/history`
- `GET, POST /api/challans`
- `PUT /api/challans/:id/pay`
- `PUT /api/challans/:id/reverse-payment` (Admin only; requires reason)
- `GET, POST /api/users` (Admin only)
- `PATCH /api/users/:id/deactivate` (Admin only)
- `GET /api/dashboard`

## Notes
- Fine amounts are demonstration values configured in `backend/routes/challans.js`; verify applicable rules before real-world use.
- Payment entry is a demonstration record, not a payment gateway integration.
- Payment updates use MongoDB transactions, which require a replica set (MongoDB Atlas supports this).
- JWT is stored in browser localStorage for this demo. For production, use a security-reviewed session strategy, HTTPS, rate limiting, audit logging, stronger validation and secrets management.
- Configure `CLIENT_URL` to your deployed frontend origin and `VITE_API_URL` to your deployed backend API URL before deployment.
