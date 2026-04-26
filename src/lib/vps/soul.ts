import path from "path";
import fs from "fs";
import { sshExecOnProfile } from "./ssh";
import { getVpsForAgent } from "./config";

/**
 * Mapeia agentId para o caminho real do SOUL.md no workspace OpenClaw:
 *   main      → {openclawDir}/workspace/SOUL.md          (Thor, agente principal)
 *   <id>      → {openclawDir}/workspace/subagents/{id}/SOUL.md  (subagentes)
 */
function remoteSoulPath(openclawDir: string, agentId: string): string {
  if (agentId === "main") return `${openclawDir}/workspace/SOUL.md`;
  return `${openclawDir}/workspace/subagents/${agentId}/SOUL.md`;
}

function remoteSoulDir(openclawDir: string, agentId: string): string {
  if (agentId === "main") return `${openclawDir}/workspace`;
  return `${openclawDir}/workspace/subagents/${agentId}`;
}

export async function readSoul(agentId: string): Promise<{ content: string; vpsName: string }> {
  const profile = getVpsForAgent(agentId);

  if (profile) {
    const file = remoteSoulPath(profile.openclawDir, agentId);
    const content = await sshExecOnProfile(`cat '${file}' 2>/dev/null || true`, profile);
    return { content: content.trimEnd(), vpsName: profile.name };
  }

  // Fallback local — espelha estrutura flat em mock-data
  const base = process.env.OPENCLAW_DIR ?? "./mock-data/openclaw";
  const localFile = path.resolve(process.cwd(), base, agentId, "SOUL.md");
  try {
    return { content: fs.readFileSync(localFile, "utf-8"), vpsName: "local" };
  } catch {
    return { content: "", vpsName: "local" };
  }
}

export async function writeSoul(agentId: string, content: string): Promise<void> {
  const profile = getVpsForAgent(agentId);

  if (profile) {
    const file = remoteSoulPath(profile.openclawDir, agentId);
    const dir = remoteSoulDir(profile.openclawDir, agentId);
    const b64 = Buffer.from(content, "utf-8").toString("base64");
    await sshExecOnProfile(
      `mkdir -p '${dir}' && printf '%s' '${b64}' | base64 -d > '${file}'`,
      profile,
    );
    return;
  }

  const base = process.env.OPENCLAW_DIR ?? "./mock-data/openclaw";
  const localDir = path.resolve(process.cwd(), base, agentId);
  if (!fs.existsSync(localDir)) fs.mkdirSync(localDir, { recursive: true });
  fs.writeFileSync(path.join(localDir, "SOUL.md"), content, "utf-8");
}
