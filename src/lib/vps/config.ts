import os from "os";

export interface VpsProfile {
  id: number;
  name: string;
  host: string;
  port: number;
  user: string;
  password?: string;
  keyPath?: string;
  timeout: number;
  openclawDir: string;
  openclawApiUrl?: string;
  /** Agent IDs that live on this VPS. Empty = catch-all (matches any unassigned agent). */
  agents: string[];
  /** Backend do agente: "openclaw" | "hermes" | "auto" (padrão). */
  backend: "openclaw" | "hermes" | "auto";
}

function expandHome(p: string): string {
  return p.startsWith("~/") ? p.replace("~", os.homedir()) : p;
}

export function getVpsProfiles(): VpsProfile[] {
  const profiles: VpsProfile[] = [];

  // Numbered profiles: VPS_1_*, VPS_2_*, …
  for (let i = 1; i <= 9; i++) {
    const host = process.env[`VPS_${i}_HOST`];
    if (!host) break;
    const keyPath = process.env[`VPS_${i}_KEY_PATH`];
    profiles.push({
      id: i,
      name: process.env[`VPS_${i}_NAME`] ?? `VPS ${i}`,
      host,
      port: parseInt(process.env[`VPS_${i}_PORT`] ?? "22", 10),
      user: process.env[`VPS_${i}_USER`] ?? "root",
      password: process.env[`VPS_${i}_PASSWORD`],
      keyPath: keyPath ? expandHome(keyPath) : undefined,
      timeout: parseInt(process.env[`VPS_${i}_SSH_TIMEOUT`] ?? "5", 10) * 1000,
      openclawDir: process.env[`VPS_${i}_OPENCLAW_DIR`] ?? "/root/.openclaw",
      openclawApiUrl: process.env[`VPS_${i}_OPENCLAW_API_URL`],
      agents: (process.env[`VPS_${i}_AGENTS`] ?? "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      backend: (process.env[`VPS_${i}_BACKEND`] ?? "auto") as VpsProfile["backend"],
    });
  }

  // Legacy fallback: single VPS_HOST
  if (profiles.length === 0 && process.env.VPS_HOST) {
    const keyPath = process.env.VPS_KEY_PATH;
    profiles.push({
      id: 1,
      name: "VPS",
      host: process.env.VPS_HOST,
      port: parseInt(process.env.VPS_PORT ?? "22", 10),
      user: process.env.VPS_USER ?? "root",
      password: process.env.VPS_PASSWORD,
      keyPath: keyPath ? expandHome(keyPath) : undefined,
      timeout: parseInt(process.env.VPS_SSH_TIMEOUT ?? "5", 10) * 1000,
      openclawDir: process.env.VPS_OPENCLAW_DIR ?? "/root/.openclaw",
      openclawApiUrl: process.env.VPS_OPENCLAW_API_URL,
      agents: [],
      backend: (process.env.VPS_BACKEND ?? "auto") as VpsProfile["backend"],
    });
  }

  return profiles;
}

/**
 * Returns the VPS profile responsible for a given agent.
 * Priority: profile that explicitly lists the agentId → catch-all (no agents list) → first profile.
 */
export function getVpsForAgent(agentId: string): VpsProfile | undefined {
  const profiles = getVpsProfiles();
  return (
    profiles.find((p) => p.agents.includes(agentId)) ??
    profiles.find((p) => p.agents.length === 0) ??
    profiles[0]
  );
}
