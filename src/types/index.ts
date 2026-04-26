export type AgentId = string;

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

