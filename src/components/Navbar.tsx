import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

const Navbar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "1rem 2rem",
      background: "#2d3748",
      color: "white"
    }}>
      <div style={{ display: "flex", gap: "1rem" }}>
        <Link to="/dashboard" style={{ color: "white" }}>Dashboard</Link>
        <Link to="/tasks" style={{ color: "white" }}>Tasks</Link>
        <Link to="/agents" style={{ color: "white" }}>Agents</Link>
      </div>

      <button onClick={handleLogout} style={{
        background: "red",
        color: "white",
        border: "none",
        padding: "0.5rem 1rem",
        cursor: "pointer"
      }}>
        Logout
      </button>
    </div>
  );
};

export default Navbar;