# Oralvis Healthcare
A polished full-stack web application that enables Technicians to upload dental scans and Dentists to view them. Built with React (Vite), Node.js/Express, SQLite, and Cloudinary for file storage.

# Features
. User Authentication with JSON Web Tokens (JWT) and role-based access control.
. Technician Portal: Upload dental scan images along with patient data.
. Dentist Portal: View uploaded scans, open images in a modal, and download PDF reports.
. Cloudinary Integration: Secure image storage and retrieval via API.
. SQLite Database: Lightweight, serverless storage of users and scans.
. Responsive UI built with TailwindCSS for clean, modern design.

# Project Structure
oralvis-healthcare/
├── backend/
│   ├── index.js
│   ├── database.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── scans.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── .env
│   └── oralvis.db
├── frontend/
│   ├── src/
│   │   ├── main.jsx
│   │   ├── App.jsx
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── styles/
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── global.css
│   └── index.html
└── README.md

# Tech Stack
Area	    Technology
Frontend	React, Vite, TailwindCSS, Axios, React Router
Backend	    Node.js, Express, SQLite, Multer, Cloudinary, JWT
Storage	    SQLite (metadata), Cloudinary (images)
Styling	    TailwindCSS
Auth	    JWT for secure role-based access control

# Quick Start Guide
Setup
Backend -
cd backend
cp .env.example .env  # or create this file with your credentials
npm install
npm run dev

# Environment Variables (.env):
PORT=5000
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=…
CLOUDINARY_API_KEY=…
CLOUDINARY_API_SECRET=…

Frontend - 
cd frontend
npm install
npm run dev

# Default Test Accounts
Use these credentials to log in quickly:

Role	    Email	            Password
Technician	tech@oralvis.com    tech123
Dentist	    dentist@oralvis.com dentist123

# Usage Overview
1. Log in as Technician to upload dental scans.
2. Add patient details, select scan type/region, and upload an image.
3. Log out or switch roles to log in as Dentist.
4. View all uploaded scans, preview images, and download PDF reports with patient details and embedded scan images.

# License

MIT License
 – feel free to clone, modify, or use it as a boilerplate for your own projects!