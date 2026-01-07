import "./attendance-summary.css";

export default function AttendanceSummary({ students }) {
  const total = students.length;
  const present = students.filter(s => s.isPresent).length;
  const absent = total - present;
  const attendancePercentage = total > 0 ? Math.round((present / total) * 100) : 0;

  const getStatus = (percentage) => {
    if (percentage >= 85) return "excellent";
    if (percentage >= 75) return "good";
    return "needs-attention";
  };

  const statusLabel = (percentage) => {
    if (percentage >= 85) return "Excellent";
    if (percentage >= 75) return "Good";
    return "Needs Attention";
  };

  const getRating = (percentage) => {
    if (percentage >= 80) return "Good";
    if (percentage >= 60) return "Average";
    return "Low";
  };

  return (
    <div className="attendance-summary">
      {/* Header */}
      <div className="summary-header">
        <h2>
          <span>📊</span> Attendance Overview
        </h2>
        <p>Real-time attendance statistics for today</p>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        {/* Total Students Card */}
        <div className="stat-card blue">
          <div className="stat-card-header">
            <div className="stat-icon blue">👥</div>
            <span className="stat-tag blue">Total</span>
          </div>
          <div className="stat-value">{total}</div>
          <div className="stat-label">Total Students</div>
          <div className="stat-progress">
            <div className="progress-bar">
              <div className="progress-fill blue" style={{ width: "100%" }}></div>
            </div>
          </div>
        </div>

        {/* Present Students Card */}
        <div className="stat-card green">
          <div className="stat-card-header">
            <div className="stat-icon green">✓</div>
            <span className="stat-tag green">Present</span>
          </div>
          <div className="stat-value">{present}</div>
          <div className="stat-label">Students Present</div>
          <div className="stat-progress">
            <div className="progress-bar">
              <div 
                className="progress-fill green" 
                style={{ width: total > 0 ? `${(present/total)*100}%` : '0%' }}
              ></div>
            </div>
            <div className="progress-text">
              <span>{total > 0 ? Math.round((present/total)*100) : 0}%</span>
            </div>
          </div>
        </div>

        {/* Absent Students Card */}
        <div className="stat-card red">
          <div className="stat-card-header">
            <div className="stat-icon red">✗</div>
            <span className="stat-tag red">Absent</span>
          </div>
          <div className="stat-value">{absent}</div>
          <div className="stat-label">Students Absent</div>
          <div className="stat-progress">
            <div className="progress-bar">
              <div 
                className="progress-fill red" 
                style={{ width: total > 0 ? `${(absent/total)*100}%` : '0%' }}
              ></div>
            </div>
            <div className="progress-text">
              <span>{total > 0 ? Math.round((absent/total)*100) : 0}%</span>
            </div>
          </div>
        </div>

        {/* Attendance Percentage Card */}
        <div className="stat-card purple">
          <div className="stat-card-header">
            <div className="stat-icon purple">%</div>
            <span className={`stat-tag ${
              attendancePercentage >= 80 ? 'green' : 
              attendancePercentage >= 60 ? 'orange' : 'red'
            }`}>
              {getRating(attendancePercentage)}
            </span>
          </div>
          <div className="stat-value">{attendancePercentage}%</div>
          <div className="stat-label">Attendance Rate</div>
          <div className="stat-progress">
            <div className="progress-bar">
              <div 
                className="progress-fill purple" 
                style={{ width: `${attendancePercentage}%` }}
              ></div>
            </div>
            <div className="progress-text">
              <span>0%</span>
              <span>Target: 85%</span>
              <span>100%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Summary Card */}
      <div className="summary-card">
        <h3>Quick Insights</h3>
        
        {/* Insights Grid */}
        <div className="insights-grid">
          <div className="insight-item">
            <div>
              <div className="insight-label">Class Strength</div>
              <div className="insight-value">{total}</div>
            </div>
            <div className="insight-icon blue">👥</div>
          </div>
          
          <div className="insight-item">
            <div>
              <div className="insight-label">Present Today</div>
              <div className="insight-value green">{present}</div>
            </div>
            <div className="insight-icon green">✓</div>
          </div>
          
          <div className="insight-item">
            <div>
              <div className="insight-label">Absent Today</div>
              <div className="insight-value red">{absent}</div>
            </div>
            <div className="insight-icon red">✗</div>
          </div>
        </div>

        {/* Additional Stats */}
        <div className="additional-stats">
          <div className="stats-row">
            <div className="stat-item">
              <div className="stat-item-label">Absentee Rate</div>
              <div className="stat-item-value">
                {total > 0 ? ((absent / total) * 100).toFixed(1) : 0}%
              </div>
            </div>
            
            <div className="stat-item">
              <div className="stat-item-label">Presence Rate</div>
              <div className="stat-item-value">
                {total > 0 ? ((present / total) * 100).toFixed(1) : 0}%
              </div>
            </div>
            
            <div className="stat-item">
              <div className="stat-item-label">To Reach 90%</div>
              <div className="stat-item-value">
                {Math.max(0, Math.ceil(total * 0.9) - present)}
              </div>
            </div>
            
            <div className="stat-item">
              <div className="stat-item-label">Status</div>
              <div className={`status-badge ${getStatus(attendancePercentage)}`}>
                {statusLabel(attendancePercentage)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}