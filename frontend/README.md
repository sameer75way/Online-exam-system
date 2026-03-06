# Frontend – Online Exam System

The frontend is built using React and provides a secure and responsive interface for users and administrators.

---

# Technologies

- React
- TypeScript
- React Router v7
- Redux Toolkit
- RTK Query
- React Hook Form
- Zod
- Material UI

---

# Application Structure

src

├── app  
│   ├── store  
│   └── providers  

├── api  

├── components  

├── features  
│   ├── auth  
│   ├── exam  
│   ├── question  
│   ├── attempt  
│   ├── leaderboard  
│   ├── results  
│   └── admin  

├── layouts  
├── pages  
├── routes  
└── theme  

---

# State Management

Redux Toolkit is used for global state.

RTK Query is used for API communication.

Benefits:

- Automatic caching
- Request deduplication
- Error handling

---

# Forms

Forms use:

- React Hook Form
- Zod validation

Benefits:

- Type safety
- Performance
- Minimal re-renders

---

# Routing

React Router v7 with lazy loading.

Routes include:

/  
/login  
/register  
/forgot-password  
/reset-password  
/dashboard  
/exam/:examId  
/leaderboard/:examId  
/results  
/admin  

---

# Security Features

Frontend protections include:

- Protected routes
- Token persistence
- Fullscreen exam mode
- Tab switch detection
- Webcam monitoring

---

# Running Frontend

Install dependencies

npm install

Create `.env`

VITE_API_URL=http://localhost:5000/api

Start development server

npm run dev

---

# Performance Optimizations

- Lazy loaded pages
- Suspense boundaries
- RTK Query caching
- Optimized component rendering

---

# UI Framework

Material UI provides:

- Responsive layout
- Accessibility
- Consistent design system