import dotenv from "dotenv";
dotenv.config(); // ✅ MUST BE FIRST

import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";

import authRoutes from "./routes/auth.routes.js";
import studentRoutes from "./routes/student.routes.js";

const app = express();
const PORT = process.env.PORT || 5000;

connectDB();


app.use(cors({
  origin: [
    "http://localhost:5000",
    "http://localhost:5173",
    "https://student-attendence-system2.netlify.app",
  ],
  credentials: true
}));

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/students", studentRoutes);

console.log("JWT_SECRET:", process.env.JWT_SECRET_KEY);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
