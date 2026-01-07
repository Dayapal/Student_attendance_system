import { useState, useMemo } from "react";
import AttendenceToggle from "./AttendenceToggle";

import "./student-list.css";

export default function StudentList({ students, refresh }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState("name");
  const [sortDirection, setSortDirection] = useState("asc");
  const [statusFilter, setStatusFilter] = useState("all");

  // Filter and sort students
  const filteredStudents = useMemo(() => {
    let filtered = students.filter(student => {
      const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          student.rollNo.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === "all" ||
                          (statusFilter === "present" && student.isPresent) ||
                          (statusFilter === "absent" && !student.isPresent);
      return matchesSearch && matchesStatus;
    });

    // Sort students
    filtered.sort((a, b) => {
      let aValue, bValue;
      
      if (sortField === "name") {
        aValue = a.name.toLowerCase();
        bValue = b.name.toLowerCase();
      } else if (sortField === "rollNo") {
        aValue = a.rollNo.toLowerCase();
        bValue = b.rollNo.toLowerCase();
      } else if (sortField === "status") {
        aValue = a.isPresent ? 1 : 0;
        bValue = b.isPresent ? 1 : 0;
      }

      if (sortDirection === "asc") {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    return filtered;
  }, [students, searchTerm, sortField, sortDirection, statusFilter]);

  // Calculate statistics
  const stats = useMemo(() => {
    const total = filteredStudents.length;
    const present = filteredStudents.filter(s => s.isPresent).length;
    const absent = total - present;
    return { total, present, absent };
  }, [filteredStudents]);

  // Handle sort
  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  // Sort icon
  const getSortIcon = (field) => {
    if (sortField !== field) return null;
    return sortDirection === "asc" ? "↑" : "↓";
  };

  // Handle quick toggle (alternative to button click)
  const handleQuickToggle = async (student) => {
    // This would need API integration similar to AttendenceToggle
    console.log("Quick toggle for:", student.name);
  };

  return (
    <div className="student-list">
      {/* Header */}
      <div className="student-list-header">
        <div className="header-top">
          <div className="header-title">
            <span>📋</span>
            <h2>Student Attendance List</h2>
          </div>
          
          <div className="header-count">
            <div className="count-number">{filteredStudents.length}</div>
            <div className="count-label">of {students.length} students</div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="filters">
          {/* Search */}
          <div className="filter-group">
            <div className="search-icon">🔍</div>
            <input
              type="text"
              className="search-input"
              placeholder="Search by name or roll number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Status Filter */}
          <div className="filter-group">
            <div className="filter-icon">⚡</div>
            <select
              className="filter-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Status</option>
              <option value="present">Present Only</option>
              <option value="absent">Absent Only</option>
            </select>
          </div>

          {/* Stats Summary */}
          <div className="stats-summary">
            <div className="stat-item">
              <span className="stat-value total">{stats.total}</span>
              <span className="stat-label">Total</span>
            </div>
            <div className="stat-item">
              <span className="stat-value present">{stats.present}</span>
              <span className="stat-label">Present</span>
            </div>
            <div className="stat-item">
              <span className="stat-value absent">{stats.absent}</span>
              <span className="stat-label">Absent</span>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="table-container">
        <table className="student-table">
          <thead className="table-header">
            <tr>
              <th onClick={() => handleSort("name")}>
                <div className="sort-header">
                  Name
                  <span className="sort-icon">{getSortIcon("name")}</span>
                </div>
              </th>
              <th onClick={() => handleSort("rollNo")}>
                <div className="sort-header">
                  Roll Number
                  <span className="sort-icon">{getSortIcon("rollNo")}</span>
                </div>
              </th>
              <th onClick={() => handleSort("status")}>
                <div className="sort-header">
                  Status
                  <span className="sort-icon">{getSortIcon("status")}</span>
                </div>
              </th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.length > 0 ? (
              filteredStudents.map((student) => (
                <tr key={student._id} className="table-row">
                  <td>
                    <div className="student-info">
                      <div className="student-avatar">
                        {student.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="student-details">
                        <div className="student-name">{student.name}</div>
                        <div className="student-id">ID: {student._id?.slice(-6) || "N/A"}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="roll-badge">#{student.rollNo}</span>
                  </td>
                  <td>
                    <div className="status-cell">
                      <div className={`status-dot ${student.isPresent ? 'present' : 'absent'}`}></div>
                      <span className={`status-text ${student.isPresent ? 'present' : 'absent'}`}>
                        {student.isPresent ? 'Present' : 'Absent'}
                      </span>
                    </div>
                  </td>
                  <td>
                    <div className="actions-cell">
                      <AttendenceToggle student={student} refresh={refresh} />
                      
                      {/* Quick Toggle */}
                      <button
                        onClick={() => handleQuickToggle(student)}
                        className="quick-toggle"
                        title={student.isPresent ? "Mark as absent" : "Mark as present"}
                      >
                        <div className={`quick-toggle-icon ${student.isPresent ? 'present' : 'absent'}`}>
                          {student.isPresent ? '✗' : '✓'}
                        </div>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4">
                  <div className="empty-state">
                    <div className="empty-icon">👥</div>
                    <h3>
                      {searchTerm || statusFilter !== "all" 
                        ? "No matching students found" 
                        : "No students available"}
                    </h3>
                    <p>
                      {searchTerm || statusFilter !== "all" 
                        ? "Try adjusting your search or filter" 
                        : "Add students to get started"}
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="table-footer">
        <div className="footer-info">
          Showing {filteredStudents.length} of {students.length} students
        </div>
        
        <div className="footer-status">
          <div className="status-indicator">
            <div className="status-dot-small present"></div>
            <span className="status-label">Present</span>
          </div>
          <div className="status-indicator">
            <div className="status-dot-small absent"></div>
            <span className="status-label">Absent</span>
          </div>
          <div className="footer-time">
            Updated just now
          </div>
        </div>
      </div>
    </div>
  );
}