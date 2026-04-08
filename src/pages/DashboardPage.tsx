import { useAuth } from "@/contexts/AuthContext";
import { TASKS, AGENTS } from "@/lib/models";

const DashboardPage = () => {
  const { user, isManager } = useAuth();

  const myTasks = isManager ? TASKS : TASKS.filter(t => t.assignedTo === user?.id);
  const pending = myTasks.filter(t => t.status === "pending").length;
  const inProgress = myTasks.filter(t => t.status === "in-progress").length;
  const completed = myTasks.filter(t => t.status === "completed").length;
  const overdue = myTasks.filter(t => t.status === "overdue").length;

  const cardStyle = (color: string) => ({
    background: "white",
    borderRadius: "12px",
    padding: "1.5rem",
    boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
    borderLeft: `4px solid ${color}`,
  });

  return (
    <div style={{ padding: "2rem" }}>
      <h1 style={{ marginBottom: "0.5rem" }}>Welcome, {user?.name} 👋</h1>
      <p style={{ color: "#718096", marginBottom: "2rem" }}>
        {isManager ? "Here's your team overview" : "Here's your task overview"}
      </p>

      {/* Stats Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem", marginBottom: "2rem" }}>
        <div style={cardStyle("#f6ad55")}>
          <p style={{ color: "#718096", fontSize: "0.9rem" }}>Pending</p>
          <h2 style={{ fontSize: "2rem", margin: "0.5rem 0" }}>{pending}</h2>
        </div>
        <div style={cardStyle("#63b3ed")}>
          <p style={{ color: "#718096", fontSize: "0.9rem" }}>In Progress</p>
          <h2 style={{ fontSize: "2rem", margin: "0.5rem 0" }}>{inProgress}</h2>
        </div>
        <div style={cardStyle("#68d391")}>
          <p style={{ color: "#718096", fontSize: "0.9rem" }}>Completed</p>
          <h2 style={{ fontSize: "2rem", margin: "0.5rem 0" }}>{completed}</h2>
        </div>
        <div style={cardStyle("#fc8181")}>
          <p style={{ color: "#718096", fontSize: "0.9rem" }}>Overdue</p>
          <h2 style={{ fontSize: "2rem", margin: "0.5rem 0" }}>{overdue}</h2>
        </div>
      </div>

      {/* Recent Tasks */}
      <div style={{ background: "white", borderRadius: "12px", padding: "1.5rem", boxShadow: "0 2px 10px rgba(0,0,0,0.08)", marginBottom: "2rem" }}>
        <h2 style={{ marginBottom: "1rem" }}>Recent Tasks</h2>
        {myTasks.slice(0, 5).map(task => (
          <div key={task.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.75rem 0", borderBottom: "1px solid #e2e8f0" }}>
            <div>
              <p style={{ fontWeight: "500" }}>{task.title}</p>
              <p style={{ fontSize: "0.85rem", color: "#718096" }}>Due: {task.dueDate}</p>
            </div>
            <span style={{
              padding: "0.25rem 0.75rem",
              borderRadius: "999px",
              fontSize: "0.8rem",
              fontWeight: "600",
              background: task.status === "completed" ? "#c6f6d5" : task.status === "overdue" ? "#fed7d7" : task.status === "in-progress" ? "#bee3f8" : "#fefcbf",
              color: task.status === "completed" ? "#276749" : task.status === "overdue" ? "#9b2335" : task.status === "in-progress" ? "#2a69ac" : "#975a16",
            }}>
              {task.status}
            </span>
          </div>
        ))}
      </div>

      {/* Agents list — manager only */}
      {isManager && (
        <div style={{ background: "white", borderRadius: "12px", padding: "1.5rem", boxShadow: "0 2px 10px rgba(0,0,0,0.08)" }}>
          <h2 style={{ marginBottom: "1rem" }}>Team Agents ({AGENTS.length})</h2>
          {AGENTS.map(agent => (
            <div key={agent.id} style={{ display: "flex", justifyContent: "space-between", padding: "0.75rem 0", borderBottom: "1px solid #e2e8f0" }}>
              <div>
                <p style={{ fontWeight: "500" }}>{agent.name}</p>
                <p style={{ fontSize: "0.85rem", color: "#718096" }}>{agent.email}</p>
              </div>
              <span style={{ background: "#ebf8ff", color: "#2b6cb0", padding: "0.25rem 0.75rem", borderRadius: "999px", fontSize: "0.8rem" }}>
                {agent.department}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DashboardPage;