import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user } = useAuth();

  return (
    <div
      style={{
        backgroundColor: "#121212",
        minHeight: "calc(100vh - 70px)", // Takes up full screen height below navbar
        color: "#ffffff",
        padding: "40px 20px",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          backgroundColor: "#1e1e1e",
          padding: "30px",
          borderRadius: "12px",
          border: "1px solid #2d2d2d",
          boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
          textAlign: "center",
        }}
      >
        <h2 style={{ color: "#3b82f6", marginBottom: "20px" }}>User Profile</h2>

        <div style={{ padding: "10px 0", borderBottom: "1px solid #333" }}>
          <p style={{ color: "#aaa", margin: "5px 0" }}>Username</p>
          <strong style={{ fontSize: "18px" }}>{user?.username}</strong>
        </div>

        <div style={{ padding: "20px 0", borderBottom: "1px solid #333" }}>
          <p style={{ color: "#aaa", margin: "5px 0" }}>
            Account Permission level
          </p>
          <span
            style={{
              backgroundColor: "#333",
              color: "#3b82f6",
              padding: "6px 12px",
              borderRadius: "6px",
              fontSize: "14px",
              fontWeight: "bold",
              display: "inline-block",
              marginTop: "5px",
            }}
          >
            {user?.role} Workspace
          </span>
        </div>

        <p style={{ color: "#666", fontSize: "12px", marginTop: "25px" }}>
          Account Status: Active Secure Session
        </p>
      </div>
    </div>
  );
}
