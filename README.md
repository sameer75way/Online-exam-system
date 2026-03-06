# Online Exam System

Note:- you can turn on or off camera protection form the env as per my system i dont have camera thats why i added this feature

A secure full-stack platform for creating and attempting online exams with timer-based control, automatic grading, leaderboard ranking, and proctoring.

This system is designed for:

- Educational platforms
- Corporate training assessments
- Certification exams
- Internal company evaluations

The platform supports exam creation, question management, real-time exam attempts, automatic result calculation, and anti-cheating mechanisms.

---

# Features

## Authentication & Security

- JWT Access + Refresh Token authentication
- Role Based Access Control (Admin / User)
- Password hashing with bcrypt
- Forgot password via email OTP
- Reset password via secure token
- Rate limiting for auth endpoints
- MongoDB injection protection
- Helmet security headers

---

## Exam Management

Admins can:

- Create exams
- Edit exams
- Delete exams
- Publish / unpublish exams
- Manage exam duration and marks

---

## Question Bank

Supports multiple question types:

- Multiple Choice Questions
- True / False

Admins can:

- Add questions to exams
- View questions by exam
- Delete questions

---

## Exam Attempt Engine

Users can:

- Start an exam
- Navigate between questions
- Mark questions for review
- Answer questions
- Track progress
- Submit exam

Features include:

- Real-time timer
- Question navigator
- Auto submission on timer expiry

---

## Automatic Grading

The system automatically calculates:

- Score
- Correct answers
- Incorrect answers
- Total marks
- Time taken

---

## Result System

Users can view:

- Attempt history
- Exam results
- Correct vs incorrect answers

---

## Leaderboard

Shows top performers for each exam.

Leaderboard displays:

- Rank
- Student name
- Score
- Attempt date

---

## Advanced Proctoring

To prevent cheating the system includes:

- Fullscreen enforcement
- Tab switch detection
- Violation logging
- Webcam monitoring
- Automatic exam termination after multiple violations

---

# Project Structure

online-exam-system

├── backend  
├── frontend  
└── README.md

---

# Tech Stack

## Backend

- Node.js
- Express
- TypeScript
- MongoDB
- Mongoose
- JWT
- Zod Validation
- Nodemailer
- Helmet
- Express Rate Limit

## Frontend

- React
- TypeScript
- React Router v7
- Redux Toolkit
- RTK Query
- React Hook Form
- Zod
- Material UI
- Lazy Loading
- Suspense

---

# Installation

Clone the repository

git clone <repo-url>

Navigate into project

cd online-exam-system

---

# Setup Backend

cd backend  
npm install

Create `.env`

PORT=5000  
MONGO_URI=your_mongodb_uri

JWT_ACCESS_SECRET=secret  
JWT_REFRESH_SECRET=secret

ACCESS_TOKEN_EXPIRY=15m  
REFRESH_TOKEN_EXPIRY=7d

SMTP_HOST=smtp.gmail.com  
SMTP_PORT=587  
SMTP_USER=email  
SMTP_PASS=password

Run server

npm run dev

---

# Setup Frontend

cd frontend  
npm install

Create `.env`

VITE_API_URL=http://localhost:5000/api

Run frontend

npm run dev

---

# API Documentation

Auth

POST /auth/register  
POST /auth/login  
POST /auth/logout  
POST /auth/refresh  
POST /auth/forgot-password  
POST /auth/reset-password  
GET /auth/me  

Exam

POST /exam  
GET /exam  
PUT /exam/:id  
DELETE /exam/:id  

Questions

POST /question  
GET /question/:examId  
DELETE /question/:id  

Attempts

POST /attempt/start  
POST /attempt/answer  
POST /attempt/submit  
GET /attempt/:id  

Results

GET /results/me  
GET /results/:attemptId  

Leaderboard

GET /leaderboard/:examId  

Proctoring

POST /proctor/violation  

Admin

GET /admin/analytics  

---

# Security Considerations

- Password hashing
- Token based authentication
- Rate limiting
- MongoDB injection protection
- Helmet headers
- Proctoring violation detection
