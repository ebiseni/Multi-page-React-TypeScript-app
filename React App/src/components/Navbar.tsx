import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav
      style={{
        backgroundColor: "#1e1e1e",
        padding: "15px 30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottom: "1px solid #2d2d2d",
        fontFamily: "sans-serif",
      }}
    >
      <div>
        <span style={{ color: "#ffffff", fontWeight: "bold" }}>
          {user.username}
        </span>
        <span
          style={{
            marginLeft: "10px",
            backgroundColor: "#333",
            color: "#3b82f6",
            padding: "4px 8px",
            borderRadius: "4px",
            fontSize: "12px",
            fontWeight: "bold",
          }}
        >
          {user.role}
        </span>
      </div>

      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        <Link to="/dashboard" style={{ color: "#aaa", textDecoration: "none" }}>
          Dashboard
        </Link>
        <Link to="/profile" style={{ color: "#aaa", textDecoration: "none" }}>
          Profile
        </Link>

        {user.role === "Admin" && (
          <Link
            to="/settings"
            style={{ color: "#aaa", textDecoration: "none" }}
          >
            Settings
          </Link>
        )}

        <button
          onClick={handleLogout}
          style={{
            backgroundColor: "transparent",
            border: "1px solid #ef4444",
            color: "#ef4444",
            padding: "6px 12px",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
