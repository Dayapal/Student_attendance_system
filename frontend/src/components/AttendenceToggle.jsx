import { useState } from "react";
import API from "../api/axios";
import "./attendance-toggle.css";

export default function AttendanceToggle({ student, refresh }) {
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState(false);

  // 🔁 Toggle attendance
  const toggleAttendance = async () => {
    if (loading || deleting) return;

    setLoading(true);
    try {
      await API.put(`/students/${student._id}/attendance`, {
        isPresent: !student.isPresent,
      });
      refresh();
    } catch (error) {
      console.error("Error updating attendance:", error);
    } finally {
      setLoading(false);
    }
  };

  // ❌ Delete student
  const deleteStudent = async (e) => {
    e.stopPropagation(); // ⛔ prevent toggle click

    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${student.name}?`
    );

    if (!confirmDelete) return;

    setDeleting(true);
    try {
      await API.delete(`/students/${student._id}`);
      refresh();
    } catch (error) {
      console.error("Error deleting student:", error);
    } finally {
      setDeleting(false);
    }
  };

  const status = student.isPresent ? "present" : "absent";

  return (
    <div className="attendance-card">
      {/* Attendance Toggle Button */}
      <button
        onClick={toggleAttendance}
        disabled={loading || deleting}
        className={`attendance-toggle-button ${status}`}
      >
        {/* Status Indicator */}
        <div className={`status-indicator ${status}`}></div>

        {/* Content */}
        <div className="button-content">
          {loading ? (
            <>
              <div className="loading-spinner"></div>
              <span>Updating...</span>
            </>
          ) : (
            <>
              <span className="button-icon">
                {student.isPresent ? "✓" : "✗"}
              </span>
              <span>{student.isPresent ? "Present" : "Absent"}</span>
            </>
          )}
        </div>

        {/* Click Hint */}
        <div className="click-hint">Click to toggle</div>
      </button>

      {/* Delete Button */}
      <button
        onClick={deleteStudent}
        disabled={deleting || loading}
        className="delete-student-button"
      >
        {deleting ? "Deleting..." : "Delete"}
      </button>
    </div>
  );
}
