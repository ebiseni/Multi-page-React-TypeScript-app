import { useAuth } from "../context/AuthContext";

export default function Settings() {
  const { user } = useAuth();

  return (
    <div
      style={{
        backgroundColor: "#121212",
        minHeight: "calc(100vh - 70px)",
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
          border: "1px solid #ef4444", // Red border to show it's a critical settings zone
          boxShadow: "0 4px 12px rgba(239, 68, 68, 0.1)",
          textAlign: "center",
        }}
      >
        <h2 style={{ color: "#ef4444", marginBottom: "20px" }}>
          Admin Settings
        </h2>

        <p style={{ color: "#aaa", lineHeight: "1.6", marginBottom: "25px" }}>
          This panel contains core system preferences. Access is strictly
          granted because your account configuration level is set to{" "}
          <strong>{user?.role}</strong>.
        </p>

        <div
          style={{
            backgroundColor: "#2a2a2a",
            padding: "15px",
            borderRadius: "8px",
            textAlign: "left",
            fontSize: "14px",
            color: "#ccc",
          }}
        >
          <div>
            System Encryption: <strong>Enabled</strong>
          </div>
          <div style={{ marginTop: "10px" }}>
            Firewall Status:{" "}
            <strong style={{ color: "#10b981" }}>Active</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
