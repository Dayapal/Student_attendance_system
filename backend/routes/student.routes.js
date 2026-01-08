import express from "express";
import Student from "../models/Student.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

/* =====================================================
   ADD STUDENT (Teacher Specific + Duplicate Safe)
   ===================================================== */
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { name, rollNo } = req.body;

    // Basic validation
    if (!name || !rollNo) {
      return res.status(400).json({
        message: "Name & Roll No required",
      });
    }

    // Check duplicate roll number per teacher
    const exists = await Student.findOne({
      rollNo,
      teacherId: req.user.id,
    });

    if (exists) {
      return res.status(400).json({
        message: "Roll No already exists",
      });
    }

    // Create student
    const student = await Student.create({
      name,
      rollNo,
      teacherId: req.user.id,
    });

    res.status(201).json(student);
  } catch (error) {
    // MongoDB duplicate key safety (race condition)
    if (error.code === 11000) {
      return res.status(400).json({
        message: "Roll No already exists",
      });
    }

    res.status(500).json({
      message: error.message,
    });
  }
});

/* =====================================================
   GET STUDENTS (Teacher Specific + Sorted)
   ===================================================== */
router.get("/", authMiddleware, async (req, res) => {
  try {
    const students = await Student.find({
      teacherId: req.user.id,
    }).sort({ createdAt: -1 }); // newest first

    res.json(students);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

/* =====================================================
   UPDATE ATTENDANCE (Secure)
   ===================================================== */
router.put("/:id/attendance", authMiddleware, async (req, res) => {
  try {
    const { isPresent } = req.body;

    const student = await Student.findOneAndUpdate(
      {
        _id: req.params.id,
        teacherId: req.user.id,
      },
      { isPresent },
      { new: true }
    );

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    res.json(student);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

/* =====================================================
   DELETE STUDENT (Teacher Specific)
   ===================================================== */
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const student = await Student.findOneAndDelete({
      _id: req.params.id,
      teacherId: req.user.id,
    });

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    res.json({
      message: "Student deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

export default router;
