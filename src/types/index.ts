export type AgentId = "sentinela" | "thor" | "picoclaw";

export type AgentStatus = "online" | "offline" | "idle" | "error";

export interface Agent {
  id: AgentId;
  name: string;
  description: string;
  status: AgentStatus;
  lastActivity: string;
  avatarInitial: string;
}

export interface MetricData {
  label: string;
  value: string;
  hint?: string;
}
