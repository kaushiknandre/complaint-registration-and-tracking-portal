# Complaint Registration and Tracking Portal (MERN Stack)

A complete, production-ready full-stack web application built using the MERN stack (MongoDB, Express, React, Node.js). This platform allows citizens to register complaints, track their status in real-time, and provides administrators with a powerful dashboard to manage and resolve issues efficiently.

## Features

### User Features
- Secure Registration and Login (JWT)
- Submit new complaints with images/documents
- Real-time tracking of complaint status
- Email notifications on status updates
- View history of past complaints
- Provide feedback and ratings on resolved complaints
- User Profile management & Password reset

### Admin Features
- Secure Admin Dashboard
- Analytics & Charts (Chart.js)
- Manage all complaints (Filter, Search, Update Status)
- Assign departments to complaints
- Export complaints to CSV
- User management

### Premium Tech Additions
- **Modern UI**: Built with Tailwind CSS v4, featuring Glassmorphism, Gradients, and Dark/Light Mode.
- **Real-time Updates**: Powered by Socket.io.
- **Live Chat**: Support widget for instant user help.
- **PWA Support**: Installable application with manifest.

## Tech Stack

- **Frontend**: React.js (Vite), Tailwind CSS, Framer Motion, Axios, React Router, Chart.js, Lucide React.
- **Backend**: Node.js, Express.js, MongoDB (Mongoose), Socket.io, JWT, bcryptjs, Multer, Nodemailer.

## Prerequisites

- Node.js (v18+ recommended)
- MongoDB running locally on `mongodb://127.0.0.1:27017/complaint_portal`

## Installation & Setup

1. **Clone/Navigate to the project**
   Make sure you are in the root directory.

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   
   # The .env file is already configured for local dev (Check .env.example)
   # Seed the database with the admin account and sample data
   npm run seed
   
   # Start the backend server
   npm run dev
   ```

3. **Frontend Setup**
   Open a new terminal window:
   ```bash
   cd frontend
   npm install
   
   # Start the React Vite app
   npm run dev
   ```

4. **Access the App**
   - Frontend: `http://localhost:5173`
   - Backend API: `http://localhost:5000`
   
   **Admin Login:**
   - Email: `admin@portal.com`
   - Password: `password123`

## Directory Structure

```
complaint-portal/
├── backend/
│   ├── controllers/   # API logic
│   ├── middleware/    # Auth, Upload, Error handlers
│   ├── models/        # Mongoose schemas (User, Complaint)
│   ├── routes/        # Express routes
│   ├── utils/         # Email service
│   ├── uploads/       # Complaint attachments
│   └── server.js      # Entry point
└── frontend/
    ├── src/
    │   ├── components/  # Navbar, Footer, ChatWidget, etc.
    │   ├── context/     # Auth and Theme context
    │   ├── pages/       # All route pages (Home, Login, Dashboard...)
    │   ├── services/    # API calls (Axios)
    │   ├── App.jsx      # Router setup
    │   └── main.jsx     # Entry point
    └── index.css        # Tailwind directives & Custom CSS
```
