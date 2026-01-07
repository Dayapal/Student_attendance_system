import { useState } from "react";
import API from "../api/axios";
import "./add-student-form.css";

export default function AddStudentForm({ refresh }) {
  const [name, setName] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);
    
    try {
      await API.post("/students", { name, rollNo });
      setName("");
      setRollNo("");
      setSuccess(true);
      refresh();
      
      setTimeout(() => setSuccess(false), 2000);
    } catch (error) {
      console.error("Error adding student:", error);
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
            {/* Student Name Input */}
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

            {/* Roll Number Input */}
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

          {/* Success Message */}
          {success && (
            <div className="success-message">
              <div className="success-dot"></div>
              <div className="success-text">Student added successfully!</div>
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

        {/* Form Tips */}
        <div className="form-tips">
          <p>Fill in all required fields to add a new student</p>
        </div>
      </div>
    </div>
  );
}