# ⚖️ LegalConnect - Online Legal Consultation Platform

## 🚀 How to Run (Step by Step)

### Prerequisites
Make sure you have installed:
- [Node.js](https://nodejs.org) (v18 or above)
- [MongoDB](https://www.mongodb.com/try/download/community) (local) OR use [MongoDB Atlas](https://www.mongodb.com/atlas) (free cloud)
- A code editor like [VS Code](https://code.visualstudio.com)

---

## 📦 STEP 1 — Setup Backend

Open a terminal and run:

```bash
cd Backend
npm install
```

Then open `Backend/.env` and fill in your values:

```
MONGO_URI=mongodb://localhost:27017/legalplatform   ← keep this if using local MongoDB
JWT_SECRET=any_random_secret_string                 ← keep as-is or change
CLOUDINARY_CLOUD_NAME=your_cloud_name               ← from cloudinary.com (free)
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

> **Cloudinary is optional** — only needed for lawyer document uploads.
> For testing, you can skip it. The platform will still work.

Start the backend:
```bash
npm run dev
```
✅ Backend runs at: http://localhost:5000

---

## 🌐 STEP 2 — Setup Frontend

Open a **new terminal** and run:

```bash
cd Frontend
npm install
npm run dev
```
✅ Frontend runs at: http://localhost:5173

---

## 👤 STEP 3 — Create Your First Admin User

Open **Postman**, **Thunder Client** (VS Code extension), or use **curl**:

```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "Admin User",
  "email": "admin@test.com",
  "password": "admin123",
  "role": "admin"
}
```

Or just register normally on the website and pick "Client" or "Lawyer" role.

---

## 🗂️ Project Structure

```
LegalConnect/
├── Backend/
│   ├── server.js              ← Main entry point
│   ├── .env                   ← Your environment variables
│   ├── config/
│   │   ├── db.js              ← MongoDB connection
│   │   └── cloudinary.js      ← Cloudinary config
│   ├── models/
│   │   ├── User.js
│   │   ├── Lawyer.js
│   │   ├── Appointment.js
│   │   └── Review.js
│   ├── controllers/           ← Business logic
│   ├── routes/                ← API endpoints
│   └── middleware/
│       └── auth.js            ← JWT authentication
│
└── Frontend/
    ├── index.html
    ├── .env                   ← API URL config
    └── src/
        ├── App.jsx            ← Routes
        ├── index.css          ← All styles
        ├── context/
        │   └── AuthContext.jsx  ← Login state (localStorage)
        ├── components/
        │   └── index.jsx      ← Spinner, Alert, Navbar, etc.
        ├── pages/
        │   ├── Home.jsx
        │   ├── Login.jsx
        │   ├── Register.jsx
        │   ├── LawyersList.jsx
        │   ├── LawyerDetail.jsx
        │   ├── MyAppointments.jsx
        │   ├── LawyerDashboard.jsx
        │   └── AdminDashboard.jsx
        └── utils/
            └── api.js         ← Axios with auto token
```

---

## 🔗 API Endpoints Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register user/lawyer |
| POST | /api/auth/login | Login |
| GET  | /api/auth/me | Get current user |
| GET  | /api/lawyers | List all verified lawyers (with filters) |
| GET  | /api/lawyers/:id | Single lawyer profile |
| POST | /api/lawyers/register | Lawyer creates profile |
| PUT  | /api/lawyers/profile | Update lawyer profile |
| POST | /api/appointments | Book appointment |
| GET  | /api/appointments/my | User's appointments |
| GET  | /api/appointments/lawyer | Lawyer's appointments |
| PUT  | /api/appointments/:id/status | Accept/reject/complete |
| POST | /api/reviews | Submit a review |
| GET  | /api/reviews/:lawyerId | Get lawyer reviews |
| GET  | /api/admin/stats | Dashboard stats |
| GET  | /api/admin/pending-lawyers | Unverified lawyers |
| PUT  | /api/admin/verify-lawyer/:id | Verify/reject lawyer |
| GET  | /api/admin/users | All users |

---

## 🎭 User Roles

| Role | Access |
|------|--------|
| **user** | Browse lawyers, book appointments, leave reviews |
| **lawyer** | Create profile, manage appointments, upload docs |
| **admin** | Verify lawyers, view all users & stats |

---

## 🛠️ Tech Stack

- **Frontend**: React 18, React Router v6, Axios, Vite
- **Backend**: Node.js, Express.js, MongoDB, Mongoose
- **Auth**: JWT (JSON Web Tokens) + bcrypt
- **Storage**: Cloudinary (document uploads)
- **Styling**: Custom CSS (no framework needed)

---

## ❓ Common Issues

**MongoDB not connecting?**
- Make sure MongoDB is running: `mongod` in terminal
- Or use MongoDB Atlas free cluster and paste the connection string in `.env`

**Port already in use?**
- Change `PORT=5001` in `Backend/.env`
- Change `VITE_API_URL=http://localhost:5001/api` in `Frontend/.env`

**CORS error?**
- Backend already has CORS enabled for all origins in development
