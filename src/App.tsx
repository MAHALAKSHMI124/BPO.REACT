import { BrowserRouter, Routes, Route, Navigate, NavLink, useNavigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import LoginPage from "@/pages/LoginPage";
import DashboardPage from "@/pages/DashboardPage";
import TasksPage from "@/pages/TasksPage";
import AgentsPage from "@/pages/AgentsPage";

const Navbar = () => {
  const { user, logout, isManager } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const linkStyle = ({ isActive }: { isActive: boolean }) => ({
    padding: "0.5rem 1rem",
    borderRadius: "8px",
    textDecoration: "none",
    fontWeight: "500",
    background: isActive ? "#4299e1" : "transparent",
    color: isActive ? "white" : "#4a5568",
  });

  return (
    <nav style={{ background: "white", boxShadow: "0 2px 10px rgba(0,0,0,0.08)", padding: "1rem 2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
        <span style={{ fontWeight: "700", fontSize: "1.2rem", color: "#2d3748" }}>🏢 BPO Manager</span>
      </div>
      <div style={{ display: "flex", gap: "0.5rem" }}>
        <NavLink to="/dashboard" style={linkStyle}>Dashboard</NavLink>
        <NavLink to="/tasks" style={linkStyle}>Tasks</NavLink>
        {isManager && <NavLink to="/agents" style={linkStyle}>Agents</NavLink>}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <span style={{ color: "#718096", fontSize: "0.9rem" }}>👤 {user?.name}</span>
        <button
          onClick={handleLogout}
          style={{ padding: "0.4rem 1rem", background: "#fc8181", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "500" }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

const ProtectedLayout = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return (
    <div style={{ minHeight: "100vh", background: "#f0f4f8" }}>
      <Navbar />
      <Routes>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="tasks" element={<TasksPage />} />
        <Route path="agents" element={<AgentsPage />} />
      </Routes>
    </div>
  );
};

const App = () => (
  <AuthProvider>
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/*" element={<ProtectedLayout />} />
      </Routes>
    </BrowserRouter>
  </AuthProvider>
);

export default App;