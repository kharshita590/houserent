# 🏠 HouseHunt — Full-Stack MERN Rental Platform

A complete house rental management system built with MongoDB, Express.js, React.js, and Node.js.

## 🚀 Live Demo (Render Deployment)

- **Frontend**: `https://househunt-frontend.onrender.com`
- **Backend API**: `https://househunt-backend.onrender.com`

---

## 📦 Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | React 18, Vite, React Router v6     |
| Styling    | Custom CSS (no frameworks)          |
| HTTP       | Axios                               |
| Backend    | Node.js, Express.js                 |
| Database   | MongoDB (Mongoose ODM)              |
| Auth       | JWT + bcryptjs                      |
| Deployment | Render (Web Service + Static Site)  |

---

## 🗂️ Project Structure

```
househunt/
├── backend/
│   ├── config/         # DB connection
│   ├── controllers/    # Business logic
│   ├── middleware/     # JWT auth middleware
│   ├── models/         # Mongoose schemas
│   ├── routes/         # Express routes
│   ├── seed.js         # Demo data seed script
│   └── server.js       # Entry point
├── frontend/
│   └── src/
│       ├── components/ # Navbar, PropertyCard, Footer, ProtectedRoute
│       ├── context/    # AuthContext (global auth state)
│       ├── pages/      # All route pages
│       └── utils/      # Axios instance
└── render.yaml         # Render deployment config
```

---

## ⚙️ Local Development

### Prerequisites
- Node.js v18+
- MongoDB Atlas account (free tier works)
- Git

### 1. Clone & Install

```bash
git clone https://github.com/your-username/househunt.git
cd househunt

# Install backend deps
cd backend && npm install

# Install frontend deps
cd ../frontend && npm install
```

### 2. Configure Environment

Create `backend/.env`:
```env
PORT=5000
MONGO_URI=mongodb+srv://USERNAME:PASSWORD@cluster.mongodb.net/househunt
JWT_SECRET=your_very_strong_random_secret_here
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### 3. Seed Database (optional)

```bash
cd backend
node seed.js
```

This creates:
- **Admin**: `admin@househunt.com` / `admin123`
- **User 1**: `priya@example.com` / `user1234`
- **User 2**: `rahul@example.com` / `user1234`
- 6 sample properties

### 4. Run Development Servers

```bash
# Terminal 1 – Backend (port 5000)
cd backend && npm run dev

# Terminal 2 – Frontend (port 5173)
cd frontend && npm run dev
```

Visit `http://localhost:5173`

---

## 🌐 Deploying to Render

### Method 1: Using render.yaml (Recommended)

1. Push to GitHub
2. Go to [render.com](https://render.com) → New → Blueprint
3. Connect your GitHub repo
4. Render auto-detects `render.yaml` and creates both services
5. Set environment variables in Render dashboard:

**Backend env vars:**
```
MONGO_URI=mongodb+srv://...
JWT_SECRET=<generate a strong random string>
CLIENT_URL=https://househunt-frontend.onrender.com
NODE_ENV=production
```

**Frontend env vars:**
```
VITE_API_URL=https://househunt-backend.onrender.com/api
```

### Method 2: Manual Setup

**Backend (Web Service):**
- Root Directory: `backend`
- Build Command: `npm install`
- Start Command: `node server.js`
- Add env vars above

**Frontend (Static Site):**
- Root Directory: `frontend`
- Build Command: `npm install && npm run build`
- Publish Directory: `dist`
- Add redirect: `/* → /index.html` (for React Router)
- Add env var: `VITE_API_URL`

---

## 🔐 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get current user |
| PUT | `/api/auth/profile` | Update profile |

### Properties
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/properties` | List approved properties (with filters) |
| GET | `/api/properties/:id` | Get property detail |
| POST | `/api/properties` | Create listing (auth required) |
| PUT | `/api/properties/:id` | Update listing (owner/admin) |
| DELETE | `/api/properties/:id` | Delete listing (owner/admin) |
| GET | `/api/properties/my` | Get my listings |

### Bookings
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/bookings/property/:id` | Send booking request |
| GET | `/api/bookings/my` | My booking requests |
| GET | `/api/bookings/owner` | Incoming requests (as owner) |
| PUT | `/api/bookings/:id/status` | Update booking status |

### Admin (admin role required)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/stats` | Dashboard statistics |
| GET | `/api/admin/properties` | All properties |
| PUT | `/api/admin/properties/:id/status` | Approve/reject property |
| GET | `/api/admin/users` | All users |
| PUT | `/api/admin/users/:id/toggle` | Suspend/activate user |
| GET | `/api/admin/bookings` | All bookings |

---

## 🎯 Features

- ✅ JWT Authentication with role-based access (user / admin)
- ✅ Property listing with admin approval workflow
- ✅ Advanced search & filter (city, type, price, bedrooms)
- ✅ Booking request system with owner approval
- ✅ User dashboard (listings, sent requests, incoming requests)
- ✅ Admin dashboard (stats, property moderation, user management)
- ✅ Responsive design for mobile & desktop
- ✅ Secure password hashing (bcryptjs)
- ✅ MongoDB indexed queries for performance

---

## 👥 Team

| Name | Role |
|------|------|
| Harshita Kumari | Team Lead |
| Harshita Sharma | Member |
| Himani Bhatt | Member |
| Himalaya Vashistha | Member |
