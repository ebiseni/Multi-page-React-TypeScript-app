import { useAuth } from "../context/AuthContext";
import AdminPanel from "../components/AdminPanel";
import EditorPanel from "../components/EditorPanel";
import ViewerPanel from "../components/ViewerPanel";

export default function Dashboard() {
  const { user } = useAuth();

  const renderDashboardContent = () => {
    switch (user?.role as string) {
      case "Admin":
        return <AdminPanel />;
      case "Editor":
        return <EditorPanel />;
      case "Viewer":
        return <ViewerPanel />;
      default:
        return <p style={{ color: "#fff" }}>No role assigned.</p>;
    }
  };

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
      <div style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
        <h2 style={{ marginBottom: "8px" }}>Dashboard Overview</h2>
        <p style={{ color: "#aaa", marginBottom: "30px" }}>
          Welcome back! Here are the workspace tools available for your account
          level.
        </p>

        <div>{renderDashboardContent()}</div>
      </div>
    </div>
  );
}
