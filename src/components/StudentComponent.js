import { useState } from "react";

function StudentComponent({ name, course, year }) {
  const [isEnrolled, setIsEnrolled] = useState(true);
  const [showDetails, setShowDetails] = useState(false);

  const toggleDetails = () => {
    setShowDetails(!showDetails);
  };

  const toggleEnrollment = () => {
    setIsEnrolled(!isEnrolled);
  };

  return (
    <div
      style={{
        border: "none",
        padding: "25px",
        margin: "15px 0",
        borderRadius: "15px",
        background: "linear-gradient(135deg, #ffffff 0%, #f1f8e9 100%)",
        boxShadow: "0 8px 20px rgba(0, 0, 0, 0.08)",
        transition: "transform 0.3s, box-shadow 0.3s",
        borderLeft: "4px solid #43a047",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-5px)";
        e.currentTarget.style.boxShadow = "0 12px 30px rgba(0, 0, 0, 0.12)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 8px 20px rgba(0, 0, 0, 0.08)";
      }}
    >
      <h3
        style={{
          margin: "0 0 20px 0",
          color: "#2e7d32",
          fontSize: "22px",
          fontWeight: "600",
        }}
      >
        {name}
      </h3>

      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <button
          onClick={toggleDetails}
          style={{
            padding: "12px 24px",
            fontSize: "14px",
            cursor: "pointer",
            background: "linear-gradient(135deg, #43a047 0%, #66bb6a 100%)",
            color: "white",
            border: "none",
            borderRadius: "25px",
            fontWeight: "500",
            transition: "transform 0.2s, box-shadow 0.2s",
            boxShadow: "0 4px 10px rgba(67, 160, 71, 0.3)",
          }}
        >
          {showDetails ? "Hide Details" : "Show Details"}
        </button>

        <button
          onClick={toggleEnrollment}
          style={{
            padding: "12px 24px",
            fontSize: "14px",
            cursor: "pointer",
            background: isEnrolled
              ? "linear-gradient(135deg, #757575 0%, #9e9e9e 100%)"
              : "linear-gradient(135deg, #43a047 0%, #66bb6a 100%)",
            color: "white",
            border: "none",
            borderRadius: "25px",
            fontWeight: "500",
            transition: "transform 0.2s, box-shadow 0.2s",
            boxShadow: isEnrolled
              ? "0 4px 10px rgba(117, 117, 117, 0.3)"
              : "0 4px 10px rgba(67, 160, 71, 0.3)",
          }}
        >
          {isEnrolled ? "Enrolled" : "Enroll"}
        </button>
      </div>

      {showDetails && (
        <div
          style={{
            marginTop: "20px",
            padding: "20px",
            background: "rgba(255, 255, 255, 0.8)",
            borderRadius: "10px",
            animation: "fadeIn 0.3s ease-in",
          }}
        >
          <p style={{ margin: "10px 0", color: "#555" }}>
            <strong style={{ color: "#2e7d32" }}>Course:</strong> {course}
          </p>
          <p style={{ margin: "10px 0", color: "#555" }}>
            <strong style={{ color: "#2e7d32" }}>Year:</strong> {year}
          </p>
          <p style={{ margin: "10px 0", color: "#555" }}>
            <strong style={{ color: "#2e7d32" }}>Status:</strong>
            <span
              style={{
                color: isEnrolled ? "#2e7d32" : "#c62828",
                fontWeight: "600",
                marginLeft: "8px",
              }}
            >
              {isEnrolled ? "Currently Enrolled" : "Not Enrolled"}
            </span>
          </p>
        </div>
      )}
    </div>
  );
}

export default StudentComponent;
