import { useState } from "react";
import { TASKS, AGENTS, Task, TaskStatus } from "@/lib/models";
import { useAuth } from "@/contexts/AuthContext";

const TasksPage = () => {
  const { user, isManager } = useAuth();
  const [tasks, setTasks] = useState<Task[]>(TASKS);
  const [filter, setFilter] = useState<string>("all");

  const myTasks = isManager ? tasks : tasks.filter(t => t.assignedTo === user?.id);
  const filtered = filter === "all" ? myTasks : myTasks.filter(t => t.status === filter);

  const getAgentName = (id: string) => AGENTS.find(a => a.id === id)?.name || "Unknown";

  const updateStatus = (taskId: string, status: TaskStatus) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status } : t));
  };

  const statusColor: Record<string, string> = {
    "pending": "#fefcbf",
    "in-progress": "#bee3f8",
    "completed": "#c6f6d5",
    "overdue": "#fed7d7",
  };

  const priorityColor: Record<string, string> = {
    "high": "#fc8181",
    "medium": "#f6ad55",
    "low": "#68d391",
  };

  return (
    <div style={{ padding: "2rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <h1>Tasks</h1>
      </div>

      {/* Filter Buttons */}
      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.5rem", flexWrap: "wrap" }}>
        {["all", "pending", "in-progress", "completed", "overdue"].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: "0.4rem 1rem",
              borderRadius: "999px",
              border: "none",
              cursor: "pointer",
              fontWeight: "500",
              background: filter === f ? "#4299e1" : "#e2e8f0",
              color: filter === f ? "white" : "#4a5568",
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Tasks Table */}
      <div style={{ background: "white", borderRadius: "12px", boxShadow: "0 2px 10px rgba(0,0,0,0.08)", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f7fafc" }}>
              <th style={{ padding: "1rem", textAlign: "left", fontWeight: "600", color: "#4a5568" }}>Title</th>
              <th style={{ padding: "1rem", textAlign: "left", fontWeight: "600", color: "#4a5568" }}>Assigned To</th>
              <th style={{ padding: "1rem", textAlign: "left", fontWeight: "600", color: "#4a5568" }}>Priority</th>
              <th style={{ padding: "1rem", textAlign: "left", fontWeight: "600", color: "#4a5568" }}>Status</th>
              <th style={{ padding: "1rem", textAlign: "left", fontWeight: "600", color: "#4a5568" }}>Due Date</th>
              {!isManager && <th style={{ padding: "1rem", textAlign: "left", fontWeight: "600", color: "#4a5568" }}>Action</th>}
            </tr>
          </thead>
          <tbody>
            {filtered.map(task => (
              <tr key={task.id} style={{ borderTop: "1px solid #e2e8f0" }}>
                <td style={{ padding: "1rem" }}>
                  <p style={{ fontWeight: "500" }}>{task.title}</p>
                  <p style={{ fontSize: "0.8rem", color: "#718096" }}>{task.description}</p>
                </td>
                <td style={{ padding: "1rem", color: "#4a5568" }}>{getAgentName(task.assignedTo)}</td>
                <td style={{ padding: "1rem" }}>
                  <span style={{ background: priorityColor[task.priority], padding: "0.2rem 0.6rem", borderRadius: "999px", fontSize: "0.8rem", fontWeight: "600" }}>
                    {task.priority}
                  </span>
                </td>
                <td style={{ padding: "1rem" }}>
                  <span style={{ background: statusColor[task.status], padding: "0.2rem 0.6rem", borderRadius: "999px", fontSize: "0.8rem", fontWeight: "600" }}>
                    {task.status}
                  </span>
                </td>
                <td style={{ padding: "1rem", color: "#4a5568" }}>{task.dueDate}</td>
                {!isManager && (
                  <td style={{ padding: "1rem" }}>
                    <select
                      value={task.status}
                      onChange={e => updateStatus(task.id, e.target.value as TaskStatus)}
                      style={{ padding: "0.4rem", borderRadius: "6px", border: "1px solid #e2e8f0", cursor: "pointer" }}
                    >
                      <option value="pending">pending</option>
                      <option value="in-progress">in-progress</option>
                      <option value="completed">completed</option>
                    </select>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <p style={{ textAlign: "center", padding: "2rem", color: "#718096" }}>No tasks found!</p>
        )}
      </div>
    </div>
  );
};

export default TasksPage;