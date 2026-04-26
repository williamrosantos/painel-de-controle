import path from "path";
import fs from "fs";
import { sshExecOnProfile } from "./ssh";
import { getVpsForAgent } from "./config";
import { detectBackend } from "./detect";

// ─── OpenClaw ────────────────────────────────────────────────────────────────
// Thor (main) → {openclawDir}/workspace/SOUL.md
// Subagentes  → {openclawDir}/workspace/subagents/{id}/SOUL.md

function ocSoulPath(openclawDir: string, agentId: string): string {
  if (agentId === "main") return `${openclawDir}/workspace/SOUL.md`;
  return `${openclawDir}/workspace/subagents/${agentId}/SOUL.md`;
}

function ocSoulDir(openclawDir: string, agentId: string): string {
  if (agentId === "main") return `${openclawDir}/workspace`;
  return `${openclawDir}/workspace/subagents/${agentId}`;
}

// ─── Hermes ──────────────────────────────────────────────────────────────────
// Tenta, em ordem: ~/.hermes/SOUL.md → ~/.hermes/rules.md → ~/.hermes/identity.md → ~/.rules
// Se nenhum existir, o editor abre vazio e o save cria ~/.hermes/SOUL.md

const HERMES_SOUL_CANDIDATES = [
  "/root/.hermes/SOUL.md",
  "/root/.hermes/rules.md",
  "/root/.hermes/identity.md",
  "/root/.rules",
];

// ─── API pública ─────────────────────────────────────────────────────────────

export async function readSoul(
  agentId: string,
): Promise<{ content: string; vpsName: string }> {
  const profile = getVpsForAgent(agentId);

  if (profile) {
    const backend = await detectBackend(profile);

    if (backend === "openclaw") {
      const file = ocSoulPath(profile.openclawDir, agentId);
      const content = await sshExecOnProfile(
        `cat '${file}' 2>/dev/null || true`,
        profile,
      );
      return { content: content.trimEnd(), vpsName: `${profile.name} · OpenClaw` };
    }

    // Hermes — tenta os candidatos em ordem
    for (const file of HERMES_SOUL_CANDIDATES) {
      const content = await sshExecOnProfile(
        `cat '${file}' 2>/dev/null || true`,
        profile,
      );
      if (content.trim()) {
        return { content: content.trimEnd(), vpsName: `${profile.name} · Hermes (${file})` };
      }
    }
    return { content: "", vpsName: `${profile.name} · Hermes` };
  }

  // Fallback local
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
  const b64 = Buffer.from(content, "utf-8").toString("base64");

  if (profile) {
    const backend = await detectBackend(profile);

    if (backend === "openclaw") {
      const file = ocSoulPath(profile.openclawDir, agentId);
      const dir = ocSoulDir(profile.openclawDir, agentId);
      await sshExecOnProfile(
        `mkdir -p '${dir}' && printf '%s' '${b64}' | base64 -d > '${file}'`,
        profile,
      );
      return;
    }

    // Hermes — salva em /root/.hermes/SOUL.md (cria a convenção)
    await sshExecOnProfile(
      `printf '%s' '${b64}' | base64 -d > '/root/.hermes/SOUL.md'`,
      profile,
    );
    return;
  }

  // Fallback local
  const base = process.env.OPENCLAW_DIR ?? "./mock-data/openclaw";
  const localDir = path.resolve(process.cwd(), base, agentId);
  if (!fs.existsSync(localDir)) fs.mkdirSync(localDir, { recursive: true });
  fs.writeFileSync(path.join(localDir, "SOUL.md"), content, "utf-8");
}
