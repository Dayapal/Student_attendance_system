import { useEffect, useState, useCallback } from "react";
import API from "../api/axios";
import AddStudentForm from "../components/AddStudentForm";
import StudentList from "../components/StudentList";
import AttendanceSummary from "../components/AttendanceSummary";
import { useAuth } from "../auth/AuthContext";
import { RefreshCw, Loader2 } from "lucide-react";
import "./dashboard.css";

export default function Dashboard() {
  const { logout, user } = useAuth();

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [showAddStudent, setShowAddStudent] = useState(false);

  const [stats, setStats] = useState({
    total: 0,
    present: 0,
    absent: 0,
    percentage: 0,
  });

  const fetchStudents = useCallback(async (showLoading = true) => {
    try {
      if (showLoading) setLoading(true);
      setRefreshing(true);
      setError("");

      const res = await API.get("/students");
      setStudents(res.data);

      const total = res.data.length;
      const present = res.data.filter((s) => s.isPresent).length;
      const absent = total - present;
      const percentage = total
        ? Math.round((present / total) * 100)
        : 0;

      setStats({ total, present, absent, percentage });
    } catch {
      setError("Failed to load students. Please try again.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

const formatName = (name) => {
  if (!name) return "Teacher";

  return name
    .split(" ")
    .map(
      (word) =>
        word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    )
    .join(" ");
};


  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  const handleLogout = async () => {
    await logout();
  };

  return (
    <div className="dashboard-container">
      {/* ================= HEADER ================= */}
      <header className="dashboard-header">
        <div className="header-content">
          {/* LEFT */}
          <div className="header-left">
            <div className="logo-text">
              <h1>Dashboard</h1>
              <p>
                Welcome, <strong>{formatName(user?.name) || "Teacher"}</strong> 👋
              </p>
            </div>
          </div>

          {/* RIGHT */}
          <div className="header-right">
            <button
              onClick={() => fetchStudents(false)}
              disabled={refreshing}
              className="header-button"
            >
              <RefreshCw className={refreshing ? "spinner" : ""} />
            </button>

            <div className="user-info">
              <div className="user-avatar">
                {user?.name?.charAt(0)?.toUpperCase() || "T"}
              </div>
              <div className="user-details">
                <p className="user-name">{formatName(user?.name) || "Teacher"}</p>
                <p className="user-role">Teacher</p>
              </div>
            </div>

            <button onClick={handleLogout} className="logout-button">
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* ================= MAIN ================= */}
      <main className="main-content">
        {/* STATS */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-value">{stats.total}</div>
            <div className="stat-label">Total Students</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{stats.present}</div>
            <div className="stat-label">Present</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{stats.absent}</div>
            <div className="stat-label">Absent</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{stats.percentage}%</div>
            <div className="stat-label">Attendance Rate</div>
          </div>
        </div>

        {/* STATES */}
        {loading && (
          <div className="loading-state">
            <Loader2 className="spinner" size={40} />
            <p>Loading students...</p>
          </div>
        )}

        {error && !loading && (
          <div className="error-state">
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && (
          <>
            {/* SECTION HEADER */}
            <div className="section-header">
              <h2>Students</h2>
              <p>Manage student records</p>

              <button
                className="add-student-btn"
                onClick={() => setShowAddStudent(true)}
              >
                ➕ Add Student
              </button>
            </div>

            <AttendanceSummary students={students} />
            <StudentList students={students} refresh={fetchStudents} />
          </>
        )}
      </main>

      {/* ================= MODAL ================= */}
      {showAddStudent && (
        <>
          <div
            className="modal-overlay"
            onClick={() => setShowAddStudent(false)}
          />

          <div className="modal-container">
            <div className="modal-box">
              <div className="modal-header">
                <h2>Add New Student</h2>
                <button
                  className="modal-close-btn"
                  onClick={() => setShowAddStudent(false)}
                >
                  ✕
                </button>
              </div>

              <AddStudentForm
                refresh={fetchStudents}
                onSuccess={() => setShowAddStudent(false)}
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
