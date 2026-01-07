import API from "../api/axios";
import { CheckCircle, XCircle, Loader2 } from "lucide-react";
import { useState } from "react";

export default function AttendanceToggle({ student, refresh }) {
  const [loading, setLoading] = useState(false);

  const toggleAttendance = async () => {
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

  return (
    <button
      onClick={toggleAttendance}
      disabled={loading}
      className={`
        relative inline-flex items-center justify-center
        min-w-30 px-6 py-3 rounded-xl
        font-semibold text-white
        transition-all duration-200
        focus:outline-none focus:ring-2 focus:ring-offset-2
        disabled:opacity-50 disabled:cursor-not-allowed
        ${student.isPresent
          ? 'bg-linear-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 focus:ring-green-500'
          : 'bg-linear-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 focus:ring-red-500'
        }
        hover:shadow-lg active:scale-95
      `}
    >
      {/* Status Indicator */}
      <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full ${student.isPresent ? 'bg-green-400' : 'bg-red-400'} animate-pulse`}></div>

      {/* Content */}
      {loading ? (
        <>
          <Loader2 className="w-5 h-5 animate-spin mr-2" />
          <span>Updating...</span>
        </>
      ) : (
        <>
          {student.isPresent ? (
            <>
              <CheckCircle className="w-5 h-5 mr-2" />
              <span>Present</span>
            </>
          ) : (
            <>
              <XCircle className="w-5 h-5 mr-2" />
              <span>Absent</span>
            </>
          )}
        </>
      )}

      {/* Click Hint */}
      <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 whitespace-nowrap text-xs text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity">
        Click to toggle
      </span>
    </button>
  );
}