STUDENT STUDY PLANNER - MERN STACK
==================================

Five pages:
1. Register
2. Login
3. Dashboard
4. Add Study Plan
5. My Study Plans

Technology:
- MongoDB
- Express.js
- React + Vite
- Node.js
- JWT authentication
- No AI features

REQUIREMENTS
- Node.js (LTS)
- MongoDB Community Server running locally OR a MongoDB Atlas connection string

SETUP
1. Extract this ZIP.
2. Open the extracted Student_Study_Planner_MERN folder in VS Code.
3. Open Terminal in VS Code.

BACKEND TERMINAL
cd backend
npm install
Copy .env.example to a new file named .env
Set MONGO_URI and JWT_SECRET in .env
npm run dev

Example local MongoDB URI:
MONGO_URI=mongodb://127.0.0.1:27017/student_study_planner

FRONTEND TERMINAL (open a SECOND terminal)
cd frontend
npm install
npm run dev

Open the local URL printed by Vite (usually http://localhost:5173).

IMPORTANT
- Start MongoDB before starting the backend if using local MongoDB.
- Keep both terminals running.
- Register a new account first, then log in.
- Never share your .env file or JWT secret.
