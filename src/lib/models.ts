export type Role = "manager" | "agent";
export type TaskStatus = "pending" | "in-progress" | "completed" | "overdue";
export type TaskPriority = "high" | "medium" | "low";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  password: string;
}

export interface Agent {
  id: string;
  name: string;
  email: string;
  department: string;
  skills: string[];
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  assignedTo: string;
  dueDate: string;
  createdAt: string;
}

export const USERS: User[] = [
  {
    id: "1",
    name: "Manager Mary",
    email: "manager@bpo.com",
    role: "manager",
    password: "manager123",
  },
  {
    id: "2",
    name: "Agent Alex",
    email: "agent@bpo.com",
    role: "agent",
    password: "agent123",
  },
];

export const AGENTS: Agent[] = [
  {
    id: "1",
    name: "Agent Alex",
    email: "agent@bpo.com",
    department: "Support",
    skills: ["Chat", "Email"],
  },
  {
    id: "2",
    name: "Agent Bob",
    email: "bob@bpo.com",
    department: "Sales",
    skills: ["Calling", "CRM"],
  },
];

export const TASKS: Task[] = [
  {
    id: "1",
    title: "Handle complaint",
    description: "Resolve ticket",
    status: "pending",
    priority: "high",
    assignedTo: "1",
    dueDate: "2024-12-20",
    createdAt: "2024-12-01",
  },
];