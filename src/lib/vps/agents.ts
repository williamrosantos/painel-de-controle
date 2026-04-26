import { sshExecOnProfile } from "./ssh";
import { getVpsProfiles } from "./config";
import type { VpsProfile } from "./config";
import { AGENTS } from "@/lib/agents";
import type { Agent, AgentStatus } from "@/types";

interface OcSession {
  agentId: string;
  key: string;
  updatedAt: number;
}

interface OcStatus {
  runtimeVersion: string;
  tasks: {
    active: number;
    byStatus: { running: number; queued: number };
    byRuntime: { subagent: number };
  };
  sessions: {
    recent: OcSession[];
  };
}

function fromMs(ms: number): string {
  const diff = Date.now() - ms;
  const mins = Math.floor(diff / 60_000);
  if (mins < 1) return "agora";
  if (mins < 60) return `há ${mins} minuto${mins !== 1 ? "s" : ""}`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `há ${hours} hora${hours !== 1 ? "s" : ""}`;
  const days = Math.floor(hours / 24);
  return `há ${days} dia${days !== 1 ? "s" : ""}`;
}

async function fromVpsProfile(profile: VpsProfile): Promise<Agent[]> {
  const raw = await sshExecOnProfile("openclaw status --json", profile);
  const oc: OcStatus = JSON.parse(raw);

  const agents: Agent[] = [];

  // Thor = agente principal (agentId "main" no OpenClaw)
  const isActive =
    (oc.tasks?.byStatus?.running ?? 0) > 0 ||
    (oc.tasks?.byStatus?.queued ?? 0) > 0;
  const mainSessions = (oc.sessions?.recent ?? []).filter(
    (s) => s.agentId === "main",
  );
  const latest = mainSessions[0];
  const thorStatus: AgentStatus = isActive
    ? "online"
    : mainSessions.length > 0
      ? "idle"
      : "offline";

  agents.push({
    id: "main",
    name: "Thor",
    description: `Agente principal · ${profile.name} · ${oc.runtimeVersion ?? ""}`.trimEnd().replace(/ ·$/, ""),
    status: thorStatus,
    lastActivity: latest ? fromMs(latest.updatedAt) : "sem sessões",
    avatarInitial: "T",
    tasks: [],
  });

  // Sentinela = subagente (diretório próprio no workspace)
  const sentinelaDir = `${profile.openclawDir}/workspace/subagents/sentinela`;
  const exists = await sshExecOnProfile(
    `test -d '${sentinelaDir}' && echo yes || echo no`,
    profile,
  );

  if (exists.trim() === "yes") {
    const subagentRuns = oc.tasks?.byRuntime?.subagent ?? 0;
    agents.push({
      id: "sentinela",
      name: "Sentinela",
      description: "Subagente de monitoramento",
      status: subagentRuns > 0 ? "online" : "idle",
      lastActivity: subagentRuns > 0 ? "executado recentemente" : "standby",
      avatarInitial: "S",
      tasks: [],
    });
  }

  return agents;
}

export async function getAgents(): Promise<Agent[]> {
  const profiles = getVpsProfiles();
  if (profiles.length === 0) return AGENTS;

  const results = await Promise.all(
    profiles.map((p) =>
      fromVpsProfile(p).catch((err) => {
        console.error(`[VPS ${p.name}] getAgents failed:`, err);
        return [] as Agent[];
      }),
    ),
  );

  const all = results.flat();
  return all.length > 0 ? all : AGENTS;
}
