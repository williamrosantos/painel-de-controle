import path from "path";
import fs from "fs";
import { randomUUID } from "crypto";
import { getVpsForAgent } from "./config";
import type { ChatMessage, Conversation } from "@/types";

function conversationsDir(): string {
  const base = process.env.OPENCLAW_DIR ?? "./mock-data/openclaw";
  return path.resolve(process.cwd(), base, "conversations");
}

function convPath(id: string): string {
  return path.join(conversationsDir(), `${id}.json`);
}

export function getConversation(id: string): Conversation | null {
  try {
    return JSON.parse(fs.readFileSync(convPath(id), "utf-8")) as Conversation;
  } catch {
    return null;
  }
}

function saveConversation(conv: Conversation): void {
  const dir = conversationsDir();
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(convPath(conv.id), JSON.stringify(conv, null, 2), "utf-8");
}

async function getAgentResponse(agentId: string, message: string): Promise<string> {
  const profile = getVpsForAgent(agentId);

  if (profile?.openclawApiUrl) {
    try {
      const res = await fetch(`${profile.openclawApiUrl}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ agent: agentId, message }),
        signal: AbortSignal.timeout(30_000),
      });
      if (res.ok) {
        const data = await res.json();
        return (data.reply ?? data.response ?? data.message ?? JSON.stringify(data)) as string;
      }
      return `[${agentId}] OpenClaw API retornou ${res.status}.`;
    } catch {
      return `[${agentId}] OpenClaw API não respondeu (${profile.openclawApiUrl}).`;
    }
  }

  const hint = profile
    ? `VPS_${profile.id}_OPENCLAW_API_URL`
    : "VPS_1_OPENCLAW_API_URL";

  return `[${agentId} — modo simulado] Recebi: "${message}"\n\nConfigure ${hint} para conectar ao agente real.`;
}

export async function sendMessage(
  conversationId: string,
  agentId: string,
  agentName: string,
  content: string,
): Promise<Conversation> {
  const now = new Date().toISOString();
  const conv: Conversation = getConversation(conversationId) ?? {
    id: conversationId,
    agentId,
    agentName,
    messages: [],
    createdAt: now,
    updatedAt: now,
  };

  const userMsg: ChatMessage = {
    id: randomUUID(),
    role: "user",
    content,
    timestamp: now,
  };
  conv.messages.push(userMsg);

  const reply = await getAgentResponse(agentId, content);
  const agentMsg: ChatMessage = {
    id: randomUUID(),
    role: "assistant",
    content: reply,
    timestamp: new Date().toISOString(),
  };
  conv.messages.push(agentMsg);
  conv.updatedAt = agentMsg.timestamp;

  saveConversation(conv);
  return conv;
}
