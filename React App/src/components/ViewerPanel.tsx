export default function ViewerPanel() {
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
        Viewer Report Panel
      </h3>

      <p style={{ color: "#aaa", marginBottom: "20px" }}>
        This is a read-only area. Here are your monthly performance statistics:
      </p>

      <ul
        style={{
          listStyleType: "none",
          padding: 0,
          margin: 0,
          color: "#eee",
          lineHeight: "2",
        }}
      >
        <li>
          Monthly Views: <strong>1,200</strong>
        </li>
        <li>
          {" "}
          Average Watch Time: <strong>3 minutes</strong>
        </li>
        <li>
          {" "}
          Engagement Rate: <strong>5%</strong>
        </li>
      </ul>
    </div>
  );
}
