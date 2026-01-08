import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    rollNo: {
      type: String,
      required: true,
    },
    isPresent: {
      type: Boolean,
      default: false,
    },
    teacherId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

/* ✅ Compound unique index */
studentSchema.index(
  { rollNo: 1, teacherId: 1 },
  { unique: true }
);

export default mongoose.model("Student", studentSchema);
