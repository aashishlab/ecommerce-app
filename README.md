# Simple E-Commerce App

A basic full-stack online store with product catalog, cart, checkout, user login, and admin order/product management.

## Features

- Product catalog browse and add to cart
- User login/register with JWT auth
- Role-based access: Admin and User
- Product management for Admin
- Order tracking for users and admin
- MongoDB database integration

## Setup

1. Install backend dependencies:
   - `cd server`
   - `npm install`
2. Install frontend dependencies:
   - `cd ../client`
   - `npm install`
3. Create `.env` in `server` from `.env.example` and update values.
4. Seed sample data:
   - `cd ../server`
   - `npm run seed`
5. Run the app in development:
   - `cd ../client`
   - `npm start`
   - Open `http://localhost:3000`

Alternatively, build the frontend for production and serve from the backend:

- `cd client && npm run build`
- `cd ../server && npm start`
- Open `http://localhost:5000`

## Admin Credentials

- Email: `admin@store.com`
- Password: `admin123`

## Notes

- The backend serves the static frontend from the `client` folder.
- Use a local MongoDB instance or provide a hosted MongoDB URI in `.env`.
