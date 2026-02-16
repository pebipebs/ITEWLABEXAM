import { Link } from "react-router-dom";

function HeaderComponent() {
  return (
    <header
      style={{
        background: "linear-gradient(135deg, #2e7d32 0%, #43a047 100%)",
        padding: "20px 40px",
        color: "white",
        boxShadow: "0 4px 15px rgba(0, 0, 0, 0.15)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: "28px",
            fontWeight: "600",
            letterSpacing: "0.5px",
          }}
        >
          Student Info App
        </h1>
        <nav>
          <Link
            to="/"
            style={{
              color: "white",
              marginRight: "30px",
              textDecoration: "none",
              fontSize: "16px",
              fontWeight: "500",
              padding: "8px 16px",
              borderRadius: "20px",
              transition: "background 0.3s",
            }}
          >
            Home
          </Link>
          <Link
            to="/students"
            style={{
              color: "white",
              textDecoration: "none",
              fontSize: "16px",
              fontWeight: "500",
              padding: "8px 16px",
              borderRadius: "20px",
              transition: "background 0.3s",
            }}
          >
            Students
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default HeaderComponent;
