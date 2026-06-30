# StockFlow — Inventory Management System (Frontend)

A production-quality MERN-stack inventory management frontend built with React (Vite), Tailwind CSS, React Router, Axios, React Icons, React Toastify, and Recharts.

## Tech Stack

- React 19 + Vite
- Tailwind CSS
- React Router DOM
- Axios (with JWT interceptors)
- React Icons (Lucide set)
- React Toastify
- Recharts

## Getting Started

```bash
npm install
npm run dev
```

The app expects a backend running at `http://localhost:5000/api`. Update `src/services/api.js` if your backend runs elsewhere.

## Backend API Contract

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | Login, returns JWT token |
| GET | /api/products | List products |
| POST | /api/products | Create product |
| PUT | /api/products/:id | Update product |
| DELETE | /api/products/:id | Delete product |
| GET | /api/products/search | Search products |
| GET | /api/products/filter | Filter products |
| GET | /api/products/pagination | Paginated products |
| GET | /api/products/sort | Sorted products |
| GET | /api/products/low-stock | Low stock products |
| GET | /api/products/recent | Recently added products |
| GET | /api/products/dashboard | Dashboard statistics |

All protected routes expect `Authorization: Bearer <JWT_TOKEN>`.

## Build

```bash
npm run build
```

Output is generated in `dist/`, ready to deploy to Vercel or any static host.

## Features

- JWT authentication with protected routes and auto-redirect on token expiry
- Responsive dark sidebar with mobile drawer
- Dashboard with stat cards, trend chart, recent products, and low stock table
- Products table with search, category filter, sorting, pagination, edit/delete with confirmation
- Add/Edit product forms with client-side validation
- Reports page with inventory & category summaries
- Analytics page with pie, bar, and line charts
- Settings page (profile, password, theme, app info)
- Toast notifications for all key actions
- Loading skeletons and empty states throughout
