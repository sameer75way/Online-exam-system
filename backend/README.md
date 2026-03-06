# Backend – Online Exam System

The backend provides APIs for authentication, exam management, attempts, results, leaderboard, and proctoring.

---

# Architecture

The backend follows a modular architecture:

src

├── config  
├── database  
├── middleware  
├── modules  
│   ├── auth  
│   ├── exam  
│   ├── question  
│   ├── attempt  
│   ├── result  
│   ├── leaderboard  
│   ├── admin  
│   └── proctor  
├── services  
├── utils  
└── routes  

Each module contains:

controller  
service  
routes  
validation  
types  

---

# Technologies

- Node.js
- Express
- TypeScript
- MongoDB
- Mongoose
- Zod
- JWT
- Nodemailer
- Helmet
- Express Rate Limit

---

# Running Backend

Install dependencies

npm install

Run development server

npm run dev

---

# Environment Variables

PORT=5000  
MONGO_URI=mongodb_uri

JWT_ACCESS_SECRET=secret  
JWT_REFRESH_SECRET=secret

ACCESS_TOKEN_EXPIRY=15m  
REFRESH_TOKEN_EXPIRY=7d

SMTP_HOST=smtp.gmail.com  
SMTP_PORT=587  
SMTP_USER=email  
SMTP_PASS=password

---

# Authentication Flow

1. User logs in
2. Server returns access token
3. Refresh token stored in httpOnly cookie
4. Access token used for API requests
5. Refresh endpoint issues new access token

---

# Proctoring System

Tracks violations during exam.

Types of violations:

- Tab switch
- Webcam missing
- Screen exit

If violations exceed threshold the exam is automatically terminated.

---

# Validation

All incoming requests are validated using Zod schemas.

Example schemas:

registerSchema  
loginSchema  
createExamSchema  
submitAttemptSchema  

---

# Error Handling

Centralized error middleware ensures consistent API responses.

Example response:

{
  "success": false,
  "message": "Validation failed"
}

---

# Security

Security middleware includes:

- Helmet
- Mongo sanitize
- Rate limiting
- JWT authentication