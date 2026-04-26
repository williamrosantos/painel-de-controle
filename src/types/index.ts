export type AgentId = string;

export type AgentStatus = "online" | "offline" | "idle" | "error";

export type TaskStatus = "todo" | "in_progress" | "done";

export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  agentId: string;
  agentName: string;
}

export interface Agent {
  id: AgentId;
  name: string;
  description: string;
  status: AgentStatus;
  lastActivity: string;
  avatarInitial: string;
  tasks: Task[];
}

export interface MetricData {
  label: string;
  value: string;
  hint?: string;
}

export interface VpsMetrics {
  cpuPercent: number;
  memUsedMb: number;
  memTotalMb: number;
  diskUsedGb: number;
  diskTotalGb: number;
}

export interface ProviderUsage {
  provider: string;
  label: string;
  usageUsd: number;
  limitUsd?: number | null;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface Conversation {
  id: string;
  agentId: string;
  agentName: string;
  messages: ChatMessage[];
  createdAt: string;
  updatedAt: string;
}

