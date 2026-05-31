export default function AdminPanel() {
  return (
    <div
      style={{
        backgroundColor: "#1e1e1e", // Dark charcoal gray background
        color: "#ffffff", // White description text
        padding: "30px 20px",
        borderRadius: "12px",
        marginTop: "20px",
        border: "1px solid #ef4444", // Dark red border to indicate Admin area
        boxShadow: "0 4px 12px rgba(239, 68, 68, 0.1)", // Soft red glow
      }}
    >
      <h3 style={{ margin: "0 0 12px 0", color: "#f87171" }}>
        ⚙️ Critical Admin Controls
      </h3>

      <p style={{ color: "#aaa", marginBottom: "20px" }}>
        Warning: System configurations can only be updated from this terminal
        screen.
      </p>

      <div style={{ display: "flex", justifyContent: "center" }}>
        <button
          style={{
            backgroundColor: "#ef4444",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: "6px",
            fontWeight: "bold",
            cursor: "pointer",
            boxShadow: "0 2px 8px rgba(239, 68, 68, 0.4)",
          }}
        >
          Database Reset
        </button>
      </div>
    </div>
  );
}
