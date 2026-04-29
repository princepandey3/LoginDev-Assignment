# Deployment Guide

This project is split into two independently deployable apps:

- **server/** — Express + MongoDB API → deploy to [Render](https://render.com)
- **client (root)/** — React + Vite SPA → deploy to [Vercel](https://vercel.com)

---

## Prerequisites

1. A **MongoDB Atlas** cluster (free tier works fine).
   - Create a cluster at https://cloud.mongodb.com
   - Get your connection string: `mongodb+srv://<user>:<pass>@cluster.mongodb.net/authapp`

2. A **Render** account (free tier) for the backend.

3. A **Vercel** account (free tier) for the frontend.

---

## 1. Deploy the Backend to Render

### Steps

1. Push the project to a GitHub repository.

2. Go to Render → **New Web Service** → connect your repo.

3. Set the following in the Render dashboard:

   | Setting | Value |
   |---|---|
   | Root Directory | `server` |
   | Build Command | `npm install` |
   | Start Command | `node index.js` |
   | Node Version | 20 |

4. Add **Environment Variables** in Render:

   | Key | Value |
   |---|---|
   | `MONGO_URI` | Your MongoDB Atlas connection string |
   | `JWT_SECRET` | A long random string (min 32 chars) |
   | `JWT_EXPIRES_IN` | `7d` |
   | `NODE_ENV` | `production` |
   | `CLIENT_URL` | Your Vercel frontend URL (add after step 2 deploy) |

5. Deploy. Note the public URL — e.g. `https://devauth-api.onrender.com`.

---

## 2. Deploy the Frontend to Vercel

### Steps

1. Go to Vercel → **Add New Project** → import your repo.

2. Set the following in the Vercel dashboard:

   | Setting | Value |
   |---|---|
   | Framework Preset | Vite |
   | Root Directory | `.` (project root) |

3. Add **Environment Variable**:

   | Key | Value |
   |---|---|
   | `VITE_API_URL` | `https://devauth-api.onrender.com/api` |

4. Deploy.

5. Go back to Render → update `CLIENT_URL` to your Vercel URL → redeploy the backend.

---

## 3. Local Development

### Backend

```bash
cd server
cp .env.example .env
# Fill in MONGO_URI and JWT_SECRET
npm install
npm run dev          # Starts on http://localhost:5000
```

### Frontend

```bash
# In project root
cp .env.example .env
# Set VITE_API_URL=http://localhost:5000/api
npm install
npm run dev          # Starts on http://localhost:5173
```

---

## Project Structure

```
project/
├── server/                     # Node.js + Express API
│   ├── config/
│   │   └── db.js               # MongoDB connection
│   ├── controllers/
│   │   └── authController.js   # signup / login / getMe
│   ├── middleware/
│   │   ├── auth.js             # JWT protect middleware
│   │   ├── errorHandler.js     # Global error handler
│   │   └── validate.js         # express-validator runner
│   ├── models/
│   │   └── User.js             # Mongoose user schema
│   ├── routes/
│   │   └── authRoutes.js       # POST /signup, POST /login, GET /me
│   ├── index.js                # Server entry point
│   ├── package.json
│   └── .env.example
│
├── src/                        # React + Vite frontend
│   ├── context/
│   │   └── AuthContext.tsx     # Global auth state + token persistence
│   ├── components/
│   │   ├── Navbar.tsx          # Top navigation with logout
│   │   └── ProtectedRoute.tsx  # React Router guard
│   ├── pages/
│   │   ├── LoginPage.tsx       # Login form
│   │   ├── SignupPage.tsx      # Signup form with password hints
│   │   └── DashboardPage.tsx   # Protected dashboard
│   ├── utils/
│   │   └── api.ts              # Fetch wrapper with auto-auth headers
│   ├── App.tsx                 # Router + AuthProvider
│   └── main.tsx
│
├── .env.example                # Frontend env template
├── DEPLOYMENT.md               # This file
└── package.json
```

---

## API Reference

All endpoints are prefixed with `/api`.

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET`  | `/health` | No | Health check |
| `POST` | `/auth/signup` | No | Register new user |
| `POST` | `/auth/login` | No | Login, returns JWT |
| `GET`  | `/auth/me` | Bearer JWT | Get own profile |

### POST /auth/signup

```json
{ "name": "Jane Doe", "email": "jane@example.com", "password": "secret123" }
```

### POST /auth/login

```json
{ "email": "jane@example.com", "password": "secret123" }
```

Both return:

```json
{
  "success": true,
  "token": "<jwt>",
  "user": { "id": "...", "name": "...", "email": "...", "role": "user", "createdAt": "..." }
}
```
