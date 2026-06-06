# Thrinethra Multi Cuisine Family Restaurant - MERN Stack

A premium, modern, and fully responsive Restaurant Management & Online Food Ordering Application.

## Features Built
- **Dual Dashboard**: Admin controls (Analytics, Orders, reservations, Menu overrides) alongside sleek Customer profiles.
- **Table Reservation System**: Instant booking workflows linked to backend.
- **Premium UI**: 100% Custom Vanilla CSS mirroring the requested brand colors (Deep Red, Gold) utilizing modern grid/flex layouts. No generic UI frameworks.
- **AI Integrations**: Simulated endpoint hooks mapping user logic for dynamic food recommendation suggestions.
- **Real-Time Trackers**: `Socket.io` instances configured.
- **Authentication**: JWT, bcrypt protected endpoints.

## 🚀 Running Locally (Docker)

1. Ensure Docker Desktop is running.
2. Run the compose environment:
   ```bash
   docker-compose up --build
   ```
3. The Frontend will be available at `http://localhost:5173`
4. The Backend will be available at `http://localhost:5000`

## ☁️ Deployment Instructions

### 1. MongoDB Atlas setup
1. Create a cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Grab the `MONGO_URI` connection string and replace `mongodb://mongodb:27017/thrinethra_db` in your production environment variables.

### 2. Backend Deployment (Render / Heroku)
1. Push the `/backend` folder logic to a repository.
2. Create a Native Web Service in Render.
3. Use Build Command: `npm install`
4. Use Start Command: `npm start`
5. Connect your Environment Variables (`MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`).

### 3. Frontend Deployment (Vercel)
1. Connect the repository containing `/frontend` to Vercel.
2. Vercel will automatically detect `Vite`.
3. Override Build Command to `npm run build` and output directory to `dist`.
4. Very Important: Add the production URL of your rendered backend to your frontend configs or as `VITE_API_URL` environment variable if you extend the API.

## 📂 Project Architecture

The Frontend uses `Vite` + `React` with highly modularized Components and Pages for extreme scalability.
The Backend uses ES Modules mapping `Controllers` to `Routes` governed by strict Mongoose Schemas.
