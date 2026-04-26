import path from "path";
import fs from "fs";
import { sshExecOnProfile, sshReadJsonOnProfile } from "./ssh";
import { getVpsProfiles } from "./config";
import type { VpsProfile } from "./config";
import { AGENTS } from "@/lib/agents";
import type { Agent, AgentStatus, Task, TaskStatus } from "@/types";

interface VpsTask {
  id: string;
  title: string;
  status: TaskStatus;
}

interface VpsAgent {
  id: string;
  name: string;
  status: AgentStatus;
  lastActivity: string;
  description?: string;
  tasks?: VpsTask[];
}

function formatLastActivity(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "agora";
  if (mins < 60) return `há ${mins} minuto${mins !== 1 ? "s" : ""}`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `há ${hours} hora${hours !== 1 ? "s" : ""}`;
  const days = Math.floor(hours / 24);
  return `há ${days} dia${days !== 1 ? "s" : ""}`;
}

function normalize(raw: VpsAgent): Agent {
  const tasks: Task[] = (raw.tasks ?? []).map((t) => ({
    id: t.id,
    title: t.title,
    status: t.status,
    agentId: raw.id,
    agentName: raw.name,
  }));
  return {
    id: raw.id,
    name: raw.name,
    description: raw.description ?? "",
    status: raw.status,
    lastActivity: formatLastActivity(raw.lastActivity),
    avatarInitial: raw.name[0].toUpperCase(),
    tasks,
  };
}

async function fromLocalDir(): Promise<Agent[]> {
  const dir = process.env.OPENCLAW_DIR ?? "./mock-data/openclaw";
  const agentsDir = path.resolve(process.cwd(), dir, "agents");
  const files = fs.readdirSync(agentsDir).filter((f) => f.endsWith(".json"));
  return files.map((file) => {
    const raw: VpsAgent = JSON.parse(
      fs.readFileSync(path.join(agentsDir, file), "utf-8"),
    );
    return normalize(raw);
  });
}

async function fromVpsProfile(profile: VpsProfile): Promise<Agent[]> {
  const listing = await sshExecOnProfile(
    `ls '${profile.openclawDir}/agents/'*.json 2>/dev/null || true`,
    profile,
  );
  const files = listing.trim().split("\n").filter(Boolean);
  return Promise.all(
    files.map((file) => sshReadJsonOnProfile<VpsAgent>(file, profile).then(normalize)),
  );
}

export async function getAgents(): Promise<Agent[]> {
  const profiles = getVpsProfiles();

  if (profiles.length === 0) {
    return fromLocalDir().catch(() => AGENTS);
  }

  const results = await Promise.all(
    profiles.map((p) =>
      fromVpsProfile(p).catch((err) => {
        console.error(`[VPS ${p.name}] SSH read failed:`, err);
        return [] as Agent[];
      }),
    ),
  );

  const vpsAgents = results.flat();
  if (vpsAgents.length > 0) return vpsAgents;

  console.error("[VPS] All profiles returned no agents, using local fallback");
  return fromLocalDir().catch(() => AGENTS);
}
