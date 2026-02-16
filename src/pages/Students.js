import { useEffect, useState } from "react";
import StudentComponent from "../components/StudentComponent";

function Students() {
  const [students] = useState([
    { id: 1, name: "Brian Ravanera", course: "Computer Science", year: 2 },
    {
      id: 2,
      name: "Jim Vincent Bariring",
      course: "Information Technology",
      year: 3,
    },
    {
      id: 3,
      name: "Mark Anthony Sanchez",
      course: "Software Engineering",
      year: 1,
    },
    { id: 4, name: "John Rod Mhar Suario", course: "Data Science", year: 4 },
  ]);

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }
        return response.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
      <div
        style={{
          background: "white",
          borderRadius: "20px",
          padding: "30px",
          boxShadow: "0 15px 40px rgba(0, 0, 0, 0.1)",
        }}
      >
        <h2
          style={{
            fontSize: "32px",
            marginBottom: "30px",
            color: "#2e7d32",
            fontWeight: "600",
          }}
        >
          Local Students
        </h2>

        {students.map((student) => (
          <StudentComponent
            key={student.id}
            name={student.name}
            course={student.course}
            year={student.year}
          />
        ))}

        <hr
          style={{
            border: "none",
            borderTop: "2px solid #e8f5e9",
            margin: "40px 0",
          }}
        />

        <h2
          style={{
            fontSize: "32px",
            marginBottom: "30px",
            color: "#2e7d32",
            fontWeight: "600",
          }}
        >
          API Users
        </h2>

        {loading && (
          <div
            style={{
              textAlign: "center",
              padding: "40px",
              fontSize: "18px",
              color: "#666",
            }}
          >
            <div
              style={{
                border: "4px solid #e8f5e9",
                borderTop: "4px solid #43a047",
                borderRadius: "50%",
                width: "40px",
                height: "40px",
                animation: "spin 1s linear infinite",
                margin: "0 auto 20px",
              }}
            ></div>
            Loading...
          </div>
        )}

        {error && (
          <div
            style={{
              color: "#c62828",
              padding: "20px",
              background: "#ffebee",
              borderRadius: "10px",
              margin: "10px 0",
            }}
          >
            Error: {error}
          </div>
        )}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "20px",
          }}
        >
          {users.map((user) => (
            <div
              key={user.id}
              style={{
                padding: "25px",
                background: "linear-gradient(135deg, #ffffff 0%, #f1f8e9 100%)",
                borderRadius: "15px",
                boxShadow: "0 8px 20px rgba(0, 0, 0, 0.1)",
                borderLeft: "4px solid #43a047",
                transition: "transform 0.3s, box-shadow 0.3s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow =
                  "0 12px 30px rgba(0, 0, 0, 0.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 8px 20px rgba(0, 0, 0, 0.1)";
              }}
            >
              <h3
                style={{
                  margin: "0 0 15px 0",
                  color: "#2e7d32",
                  fontSize: "20px",
                  fontWeight: "600",
                }}
              >
                {user.name}
              </h3>
              <p style={{ margin: "8px 0", color: "#555", fontSize: "14px" }}>
                <strong style={{ color: "#2e7d32" }}>Email:</strong>{" "}
                {user.email}
              </p>
              <p style={{ margin: "8px 0", color: "#555", fontSize: "14px" }}>
                <strong style={{ color: "#2e7d32" }}>Phone:</strong>{" "}
                {user.phone}
              </p>
              <p style={{ margin: "8px 0", color: "#555", fontSize: "14px" }}>
                <strong style={{ color: "#2e7d32" }}>Website:</strong>{" "}
                {user.website}
              </p>
              <p style={{ margin: "8px 0", color: "#555", fontSize: "14px" }}>
                <strong style={{ color: "#2e7d32" }}>Address:</strong>{" "}
                {user.address?.street}, {user.address?.city}
              </p>
              <p style={{ margin: "8px 0", color: "#555", fontSize: "14px" }}>
                <strong style={{ color: "#2e7d32" }}>Company:</strong>{" "}
                {user.company?.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Students;
