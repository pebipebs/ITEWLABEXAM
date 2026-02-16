import { Link } from "react-router-dom";

function Home() {
  return (
    <div
      style={{
        textAlign: "center",
        padding: "60px 20px",
        minHeight: "80vh",
      }}
    >
      <div
        style={{
          background: "white",
          borderRadius: "20px",
          padding: "50px",
          boxShadow: "0 15px 40px rgba(0, 0, 0, 0.1)",
          maxWidth: "700px",
          margin: "0 auto",
        }}
      >
        <h2
          style={{
            fontSize: "42px",
            marginBottom: "30px",
            color: "#2e7d32",
            fontWeight: "700",
          }}
        >
          Welcome to Student Info App
        </h2>

        <p
          style={{
            fontSize: "18px",
            color: "#666",
            marginBottom: "30px",
            lineHeight: "1.6",
          }}
        >
          This is a simple React application that demonstrates:
        </p>

        <ul
          style={{
            textAlign: "left",
            display: "inline-block",
            margin: "20px 0",
          }}
        >
          <li
            style={{
              padding: "15px 20px",
              margin: "10px 0",
              background: "linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%)",
              borderRadius: "10px",
              fontSize: "16px",
              color: "#333",
              borderLeft: "3px solid #43a047",
            }}
          >
            Component usage
          </li>
          <li
            style={{
              padding: "15px 20px",
              margin: "10px 0",
              background: "linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%)",
              borderRadius: "10px",
              fontSize: "16px",
              color: "#333",
              borderLeft: "3px solid #43a047",
            }}
          >
            Props and state management
          </li>
          <li
            style={{
              padding: "15px 20px",
              margin: "10px 0",
              background: "linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%)",
              borderRadius: "10px",
              fontSize: "16px",
              color: "#333",
              borderLeft: "3px solid #43a047",
            }}
          >
            Client-side routing
          </li>
          <li
            style={{
              padding: "15px 20px",
              margin: "10px 0",
              background: "linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%)",
              borderRadius: "10px",
              fontSize: "16px",
              color: "#333",
              borderLeft: "3px solid #43a047",
            }}
          >
            API data handling with fetch
          </li>
        </ul>

        <div style={{ marginTop: "40px" }}>
          <Link to="/students">
            <button
              style={{
                padding: "15px 40px",
                fontSize: "18px",
                cursor: "pointer",
                background: "linear-gradient(135deg, #43a047 0%, #66bb6a 100%)",
                color: "white",
                border: "none",
                borderRadius: "30px",
                fontWeight: "600",
                boxShadow: "0 8px 20px rgba(67, 160, 71, 0.3)",
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = "translateY(-3px)";
                e.target.style.boxShadow = "0 12px 30px rgba(67, 160, 71, 0.4)";
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "0 8px 20px rgba(67, 160, 71, 0.3)";
              }}
            >
              View Students
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
