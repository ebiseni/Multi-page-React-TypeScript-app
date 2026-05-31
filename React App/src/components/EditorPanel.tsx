export default function EditorPanel() {
  return (
    <div
      style={{
        backgroundColor: "#1e1e1e",
        color: "#ffffff",
        padding: "30px 20px",
        borderRadius: "12px",
        marginTop: "20px",
        border: "1px solid #2d2d2d",
        boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
      }}
    >
      <h3 style={{ margin: "0 0 12px 0", color: "#3b82f6" }}>
        Editor Management Panel
      </h3>

      <p style={{ color: "#aaa", marginBottom: "20px" }}>
        Welcome, Content Team! Use the tools below to modify live blog articles.
      </p>

      <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
        <button
          style={{
            padding: "8px 16px",
            borderRadius: "6px",
            border: "none",
            backgroundColor: "#3b82f6",
            color: "#fff",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Create New Post
        </button>

        <button
          style={{
            padding: "8px 16px",
            borderRadius: "6px",
            border: "1px solid #444",
            backgroundColor: "#2a2a2a",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          Edit Pending Drafts
        </button>
      </div>
    </div>
  );
}
