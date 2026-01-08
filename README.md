# 📘 Student Attendance System

A full-stack **Student Attendance Management System** built using the **MERN stack**.  
This application allows teachers to securely log in, manage students, and track attendance efficiently.

---

## 🚀 Live Demo

- **Frontend (Netlify)**  
  👉 https://student-attendence-system2.netlify.app/

- **Backend API (Render)**  
  👉 https://student-attendance-system-4rtg.onrender.com

---

## 🛠️ Tech Stack

### Frontend
- React (Vite)
- React Router
- Axios
- Context API (Authentication)
- Lucide Icons
- CSS

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication
- bcryptjs
- CORS

### Deployment
- Frontend: Netlify
- Backend: Render
- Database: MongoDB Atlas

---

## ✨ Features

### 🔐 Authentication
- Teacher Registration
- Teacher Login
- JWT-based Authentication
- Protected Routes
- Persistent Login using Local Storage

### 👨‍🏫 Teacher Dashboard
- Personalized Welcome with Teacher Name
- Logout functionality
- Attendance summary (Present / Absent / Percentage)

### 👨‍🎓 Student Management
- Add new students
- View all students
- Mark attendance (Present / Absent)
- Attendance statistics

### 🌐 Production Ready
- Environment-based API configuration
- CORS configured for production frontend
- Secure API access using JWT

---

## 📂 Project Structure

Student_Attendance_System/
│
├── backend/
│ ├── config/
│ │ └── db.js # MongoDB connection
│ ├── models/
│ │ ├── User.js # Teacher (User) schema
│ │ └── Student.js # Student schema
│ ├── routes/
│ │ ├── auth.routes.js # Authentication routes (register, login)
│ │ └── student.routes.js # Student & attendance routes
│ ├── index.js # Express server entry point
│ ├── .env # Backend environment variables
│ └── package.json
│
├── frontend/
│ ├── src/
│ │ ├── api/
│ │ │ └── axios.js # Axios instance with baseURL & JWT interceptor
│ │ ├── auth/
│ │ │ └── AuthContext.jsx # Global authentication context
│ │ ├── components/
│ │ │ ├── AddStudentForm.jsx # Add new student modal
│ │ │ ├── StudentList.jsx # Student list & attendance toggle
│ │ │ └── AttendanceSummary.jsx # Attendance statistics
│ │ ├── pages/
│ │ │ ├── Login.jsx # Teacher login page
│ │ │ ├── Register.jsx # Teacher registration page
│ │ │ └── Dashboard.jsx # Main dashboard
│ │ ├── App.jsx # App routes
│ │ └── main.jsx # React entry point
│ ├── .env # Frontend environment variables
│ ├── vite.config.js
│ └── package.json
│