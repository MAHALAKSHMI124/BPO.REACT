import { useState } from "react";
import { AGENTS, Agent } from "@/lib/models";
import { useAuth } from "@/contexts/AuthContext";

const AgentsPage = () => {
  const { isManager } = useAuth();
  const [agents, setAgents] = useState<Agent[]>(AGENTS);
  const [showForm, setShowForm] = useState(false);
  const [newAgent, setNewAgent] = useState({ name: "", email: "", department: "", skills: "" });

  const handleAdd = () => {
    if (!newAgent.name || !newAgent.email) return;
    const agent: Agent = {
      id: String(agents.length + 1),
      name: newAgent.name,
      email: newAgent.email,
      department: newAgent.department,
      skills: newAgent.skills.split(",").map(s => s.trim()),
    };
    setAgents(prev => [...prev, agent]);
    setNewAgent({ name: "", email: "", department: "", skills: "" });
    setShowForm(false);
  };

  const handleDelete = (id: string) => {
    setAgents(prev => prev.filter(a => a.id !== id));
  };

  return (
    <div style={{ padding: "2rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <h1>Agents</h1>
        {isManager && (
          <button
            onClick={() => setShowForm(!showForm)}
            style={{ padding: "0.6rem 1.2rem", background: "#4299e1", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "600" }}
          >
            + Add Agent
          </button>
        )}
      </div>

      {/* Add Agent Form */}
      {showForm && (
        <div style={{ background: "white", padding: "1.5rem", borderRadius: "12px", boxShadow: "0 2px 10px rgba(0,0,0,0.08)", marginBottom: "2rem" }}>
          <h3 style={{ marginBottom: "1rem" }}>New Agent</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            {[
              { label: "Name", key: "name", placeholder: "Agent name" },
              { label: "Email", key: "email", placeholder: "agent@bpo.com" },
              { label: "Department", key: "department", placeholder: "Support / Sales" },
              { label: "Skills", key: "skills", placeholder: "Chat, Email, CRM" },
            ].map(field => (
              <div key={field.key}>
                <label style={{ display: "block", marginBottom: "0.4rem", fontWeight: "500" }}>{field.label}</label>
                <input
                  value={newAgent[field.key as keyof typeof newAgent]}
                  onChange={e => setNewAgent(prev => ({ ...prev, [field.key]: e.target.value }))}
                  placeholder={field.placeholder}
                  style={{ width: "100%", padding: "0.6rem", border: "1px solid #e2e8f0", borderRadius: "8px", boxSizing: "border-box" }}
                />
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
            <button onClick={handleAdd} style={{ padding: "0.6rem 1.2rem", background: "#48bb78", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "600" }}>
              Save Agent
            </button>
            <button onClick={() => setShowForm(false)} style={{ padding: "0.6rem 1.2rem", background: "#e2e8f0", border: "none", borderRadius: "8px", cursor: "pointer" }}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Agents Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1rem" }}>
        {agents.map(agent => (
          <div key={agent.id} style={{ background: "white", borderRadius: "12px", boxShadow: "0 2px 10px rgba(0,0,0,0.08)", overflow: "hidden" }}>
            <div style={{ background: "#ebf8ff", padding: "1rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <p style={{ fontWeight: "600", fontSize: "1rem" }}>{agent.name}</p>
                <p style={{ fontSize: "0.85rem", color: "#718096" }}>{agent.email}</p>
              </div>
              <span style={{ background: "#4299e1", color: "white", padding: "0.25rem 0.75rem", borderRadius: "999px", fontSize: "0.8rem" }}>
                {agent.department}
              </span>
            </div>
            <div style={{ padding: "1rem" }}>
              <p style={{ fontWeight: "500", marginBottom: "0.5rem", fontSize: "0.9rem" }}>Skills:</p>
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                {agent.skills.map(skill => (
                  <span key={skill} style={{ background: "#f0fff4", color: "#276749", padding: "0.2rem 0.6rem", borderRadius: "999px", fontSize: "0.8rem", border: "1px solid #c6f6d5" }}>
                    {skill}
                  </span>
                ))}
              </div>
              {isManager && (
                <button
                  onClick={() => handleDelete(agent.id)}
                  style={{ marginTop: "1rem", padding: "0.4rem 0.8rem", background: "#fed7d7", color: "#9b2335", border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "0.85rem" }}
                >
                  Remove
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AgentsPage;