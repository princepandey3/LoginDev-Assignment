# DevAuth — Full-Stack JWT Authentication App

A production-ready full-stack web application featuring secure user authentication, built as an internship assignment. The project demonstrates clean architecture, modern tooling, and deployment best practices.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Environment Variables](#environment-variables)
  - [Local Development](#local-development)
- [API Reference](#api-reference)
- [Architecture Deep Dive](#architecture-deep-dive)
  - [Server (MVC)](#server-mvc)
  - [Client (React)](#client-react)
  - [Authentication Flow](#authentication-flow)
- [Security](#security)
- [Deployment](#deployment)
  - [Backend on Render](#backend-on-render)
  - [Frontend on Vercel](#frontend-on-vercel)
- [Screenshots](#screenshots)
- [License](#license)

---

## Overview

DevAuth is a two-part application:

1. **A REST API** (Node.js + Express + MongoDB) that handles user registration, login, and token-based profile access using JSON Web Tokens.
2. **A React SPA** (Vite + TypeScript + Tailwind CSS) that provides a polished login/signup experience and a protected dashboard visible only to authenticated users.

The entire codebase follows industry conventions — MVC on the server, context-based state management on the client, and clear separation of concerns throughout.

---

## Features

### Authentication

- User registration with name, email, and password
- Login with email/password credentials
- JWT-based stateless authentication with configurable expiry
- Automatic token injection on every API request
- Token persistence in `localStorage` (survives page refreshes)
- Silent token hydration — user session restored on app load via `/api/auth/me`
- One-click logout that clears token and redirects

### Security

- Passwords hashed with **bcryptjs** (12 salt rounds) before storage
- JWT signed with a server-side secret, verified on every protected request
- Server-side input validation with **express-validator** on all endpoints
- Mongoose schema-level validation (email format, password length, unique email)
- Global error handler that normalises Mongoose errors into clean API responses
- CORS locked to the configured frontend origin
- Password field excluded from query results by default (`select: false`)

### User Experience

- Responsive design — works on mobile, tablet, and desktop
- Loading spinners on all async operations (login, signup, session hydration)
- Inline error messages with clear copy
- Show/hide password toggle on login and signup forms
- Live password rule feedback on the signup page (length, contains number)
- Protected route guard redirects unauthenticated users to login
- Sticky navbar with user avatar and sign-out button

### Developer Experience

- Clean MVC architecture on the server
- Centralised API client with automatic auth headers
- TypeScript on the frontend
- ESLint + Prettier-ready configuration
- Environment variable templates (`.env.example`) for both server and client
- Comprehensive deployment guide included

---

## Tech Stack

| Layer                | Technology              | Purpose                                     |
| -------------------- | ----------------------- | ------------------------------------------- |
| **Server Runtime**   | Node.js 20              | JavaScript runtime                          |
| **Server Framework** | Express 4               | HTTP server and routing                     |
| **Database**         | MongoDB Atlas           | Cloud-hosted document database              |
| **ODM**              | Mongoose 8              | Schema modelling and validation             |
| **Auth**             | jsonwebtoken + bcryptjs | JWT signing/verification + password hashing |
| **Validation**       | express-validator       | Request body validation                     |
| **Logging**          | morgan                  | HTTP request logging (dev only)             |
| **Client Framework** | React 18                | Component-based UI                          |
| **Client Build**     | Vite 5                  | Fast dev server and production bundler      |
| **Language**         | TypeScript              | Type safety on the frontend                 |
| **Styling**          | Tailwind CSS 3          | Utility-first responsive CSS                |
| **Icons**            | Lucide React            | Consistent icon set                         |
| **Routing**          | React Router 6          | Client-side routing with guards             |

---

## Project Structure

```
project/
├── server/                          # Express + MongoDB API
│   ├── config/
│   │   └── db.js                    # MongoDB connection helper
│   ├── controllers/
│   │   └── authController.js        # signup, login, getMe handlers
│   ├── middleware/
│   │   ├── auth.js                  # JWT verification middleware
│   │   ├── errorHandler.js          # Global error handler
│   │   └── validate.js              # express-validator result runner
│   ├── models/
│   │   └── User.js                  # Mongoose user schema + bcrypt hook
│   ├── routes/
│   │   └── authRoutes.js            # POST /signup, POST /login, GET /me
│   ├── index.js                     # Server entry point
│   ├── package.json
│   └── .env.example
│
├── src/                             # React + Vite frontend
│   ├── context/
│   │   └── AuthContext.tsx          # Global auth state + token persistence
│   ├── components/
│   │   ├── Navbar.tsx               # Top navigation with user info + logout
│   │   └── ProtectedRoute.tsx       # React Router auth guard
│   ├── pages/
│   │   ├── LoginPage.tsx            # Login form with validation
│   │   ├── SignupPage.tsx           # Signup form with password hints
│   │   └── DashboardPage.tsx        # Protected dashboard
│   ├── utils/
│   │   └── api.ts                   # Fetch wrapper with auto Bearer token
│   ├── App.tsx                      # Router + AuthProvider
│   ├── main.tsx                     # React DOM entry
│   └── index.css                    # Tailwind directives
│
├── .env.example                     # Frontend env template
├── DEPLOYMENT.md                    # Step-by-step deployment guide
├── README.md                        # This file
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```

---

## Getting Started

### Prerequisites

- **Node.js** v18+ (v20 recommended)
- **npm** v9+
- A **MongoDB Atlas** cluster (free M0 tier works) — [create one here](https://cloud.mongodb.com)
- Git

### Environment Variables

#### Server (`server/.env`)

Copy `server/.env.example` to `server/.env` and fill in:

| Variable         | Description                     | Example                                                                           |
| ---------------- | ------------------------------- | --------------------------------------------------------------------------------- |
| `MONGO_URI`      | MongoDB Atlas connection string | `mongodb+srv://user:pass@cluster.mongodb.net/authapp?retryWrites=true&w=majority` |
| `JWT_SECRET`     | Secret key for signing JWTs     | `a1b2c3d4e5f6g7h8i9j0...` (min 32 chars)                                          |
| `JWT_EXPIRES_IN` | Token lifetime                  | `7d`                                                                              |
| `PORT`           | Server port                     | `5000`                                                                            |
| `CLIENT_URL`     | Frontend origin (for CORS)      | `http://localhost:5173`                                                           |

#### Frontend (project root `.env`)

Copy `.env.example` to `.env` and fill in:

| Variable       | Description          | Example                     |
| -------------- | -------------------- | --------------------------- |
| `VITE_API_URL` | Backend API base URL | `http://localhost:5000/api` |

### Local Development

**1. Start the backend:**

```bash
cd server
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
npm install
npm run dev
```

The API starts at `http://localhost:5000`.

**2. Start the frontend (in a separate terminal):**

```bash
# In the project root
cp .env.example .env
# Edit .env — set VITE_API_URL=http://localhost:5000/api
npm install
npm run dev
```

The app opens at `http://localhost:5173`.

**3. Open the app** — you should see the login page. Click "Create one" to register, then log in to access the dashboard.

---

## API Reference

Base URL: `http://localhost:5000/api`

### Health Check

```
GET /health
```

```json
{ "status": "ok", "timestamp": "2026-04-29T12:00:00.000Z" }
```

### Register a New User

```
POST /auth/signup
Content-Type: application/json

{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "secret123"
}
```

**Response (201):**

```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "66241844...",
    "name": "Jane Doe",
    "email": "jane@example.com",
    "role": "user",
    "createdAt": "2026-04-29T12:00:00.000Z"
  }
}
```

**Validation rules:**

- `name` — required, max 60 chars
- `email` — required, valid email format
- `password` — required, min 6 chars

### Login

```
POST /auth/login
Content-Type: application/json

{
  "email": "jane@example.com",
  "password": "secret123"
}
```

**Response (200):** Same shape as signup.

**Validation rules:**

- `email` — required, valid email format
- `password` — required

### Get Current User (Protected)

```
GET /auth/me
Authorization: Bearer <token>
```

**Response (200):**

```json
{
  "success": true,
  "user": {
    "id": "66241844...",
    "name": "Jane Doe",
    "email": "jane@example.com",
    "role": "user",
    "createdAt": "2026-04-29T12:00:00.000Z"
  }
}
```

**Error (401):**

```json
{ "success": false, "message": "Not authorized — no token" }
```

---

## Architecture Deep Dive

### Server (MVC)

The backend follows the **Model-View-Controller** pattern adapted for a REST API:

| Layer          | Responsibility                                        | Files                                                  |
| -------------- | ----------------------------------------------------- | ------------------------------------------------------ |
| **Model**      | Data schema, validation, and persistence logic        | `models/User.js`                                       |
| **Controller** | Request handling, business logic, response formatting | `controllers/authController.js`                        |
| **Route**      | URL mapping and middleware chaining                   | `routes/authRoutes.js`                                 |
| **Middleware** | Cross-cutting concerns (auth, validation, errors)     | `middleware/auth.js`, `validate.js`, `errorHandler.js` |
| **Config**     | Database connection setup                             | `config/db.js`                                         |

**Request lifecycle:**

```
HTTP Request
  → CORS middleware
  → JSON body parser
  → Route matcher
  → express-validator checks
  → validate middleware (rejects if errors)
  → protect middleware (verifies JWT, for /me only)
  → Controller handler
  → Response / Error → errorHandler
```

### Client (React)

The frontend is organised by **concern**:

| Directory     | Purpose                                            |
| ------------- | -------------------------------------------------- |
| `context/`    | Global state (auth) via React Context + hooks      |
| `components/` | Reusable UI pieces (Navbar, ProtectedRoute)        |
| `pages/`      | Full-screen route views (Login, Signup, Dashboard) |
| `utils/`      | Shared helpers (API fetch wrapper)                 |

**State flow:**

```
App mounts
  → AuthProvider reads token from localStorage
  → If token exists, calls GET /auth/me to hydrate user
  → If valid, user is set in context → protected routes render
  → If invalid, token is cleared → redirect to /login
```

### Authentication Flow

```
┌──────────┐     POST /auth/signup      ┌──────────┐
│  React   │ ──────────────────────────→ │  Express  │
│  Signup  │     { name, email, pass }   │  Controller│
│  Page    │ ←────────────────────────── │           │
│          │     { token, user }         │  bcrypt   │
└──────────┘                             │  hash pw  │
                                         └─────┬─────┘
                                               │
┌──────────┐     POST /auth/login       ┌──────▼─────┐
│  React   │ ──────────────────────────→ │  Mongoose  │
│  Login   │     { email, pass }        │  User Model │
│  Page    │ ←────────────────────────── │            │
│          │     { token, user }         │  compare   │
└──────────┘                             │  password  │
                                         └─────┬──────┘
                                               │
┌──────────┐     GET /auth/me          ┌────────▼──────┐
│  React   │ ─────────────────────────→│  protect      │
│Dashboard │     Authorization:        │  middleware    │
│  Page    │     Bearer <token>         │  verifies JWT  │
│          │ ←──────────────────────────│  attaches user │
│          │     { user }              └───────────────┘
└──────────┘
```

---

## Security

| Concern          | Mitigation                                                                |
| ---------------- | ------------------------------------------------------------------------- |
| Password storage | bcryptjs with 12 salt rounds — never stored or returned as plaintext      |
| Token leakage    | Password excluded from Mongoose queries via `select: false`               |
| Token theft      | JWT expiry configurable (default 7d); cleared on logout                   |
| Invalid input    | express-validator on every route + Mongoose schema validation             |
| Duplicate emails | Mongoose unique index + global error handler returns 409                  |
| CORS attacks     | Origin locked to `CLIENT_URL` env var                                     |
| Error exposure   | Stack traces only shown in development mode                               |
| Route protection | Server-side `protect` middleware + client-side `ProtectedRoute` component |

---

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for the complete step-by-step guide.

**Quick summary:**

1. **Backend** → [Render](https://render.com) — set root directory to `server`, add env vars, deploy.
2. **Frontend** → [Vercel](https://vercel.com) — set `VITE_API_URL` to your Render API URL, deploy.
3. Update `CLIENT_URL` on Render to your Vercel domain, redeploy.

---

## License

This project is licensed under the MIT License. Free for personal and educational use.
