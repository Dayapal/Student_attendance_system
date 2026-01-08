import { useState } from "react";
import API from "../api/axios";
import "./add-student-form.css";

export default function AddStudentForm({ refresh }) {
  const [name, setName] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);
    setError("");

    try {
      await API.post("/students", { name, rollNo });

      setName("");
      setRollNo("");
      setSuccess(true);
      refresh();

      setTimeout(() => setSuccess(false), 2000);
    } catch (err) {
      if (
        err.response &&
        err.response.status === 400 &&
        err.response.data.message === "Roll No already exists"
      ) {
        setError("This roll number already exists.");
      } else if (err.response?.status === 401) {
        setError("Session expired. Please login again.");
      } else {
        setError("Failed to add student. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-student-form-container">
      <div className="add-student-form">
        {/* Header */}
        <div className="form-header">
          <div className="form-header-icon">➕</div>
          <h2>Add New Student</h2>
        </div>

        {/* Form */}
        <form onSubmit={submitHandler}>
          <div className="form-fields">
            {/* Student Name */}
            <div className="form-field">
              <label htmlFor="name">Student Name</label>
              <div className="input-group">
                <div className="input-icon">👤</div>
                <input
                  type="text"
                  id="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter student name"
                />
              </div>
            </div>

            {/* Roll Number */}
            <div className="form-field">
              <label htmlFor="rollNo">Roll Number</label>
              <div className="input-group">
                <div className="input-icon">#️⃣</div>
                <input
                  type="text"
                  id="rollNo"
                  required
                  value={rollNo}
                  onChange={(e) => setRollNo(e.target.value)}
                  placeholder="Enter roll number"
                />
              </div>
            </div>
          </div>

          {/* ❌ Error Message */}
          {error && (
            <div className="error-message">
              ⚠️ {error}
            </div>
          )}

          {/* ✅ Success Message */}
          {success && (
            <div className="success-message">
              <div className="success-dot"></div>
              <div className="success-text">
                Student added successfully!
              </div>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading || !name.trim() || !rollNo.trim()}
            className="submit-button"
          >
            {loading ? (
              <>
                <div className="spinner"></div>
                <span>Adding...</span>
              </>
            ) : (
              <>
                <span>➕</span>
                <span>Add Student</span>
              </>
            )}
          </button>
        </form>

        {/* Tips */}
        <div className="form-tips">
          <p>Fill in all required fields to add a new student</p>
        </div>
      </div>
    </div>
  );
}
