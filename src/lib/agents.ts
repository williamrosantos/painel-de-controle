import type { Agent } from "@/types";

export const AGENTS: Agent[] = [
  {
    id: "main",
    name: "Thor",
    description: "Agente principal — automação e integrações.",
    status: "idle",
    lastActivity: "desconhecido",
    avatarInitial: "T",
    tasks: [
      { id: "t3", title: "Processar webhook Telegram", status: "in_progress", agentId: "main", agentName: "Thor" },
      { id: "t4", title: "Enviar relatório diário", status: "todo", agentId: "main", agentName: "Thor" },
    ],
  },
  {
    id: "sentinela",
    name: "Sentinela",
    description: "Subagente de monitoramento e segurança.",
    status: "idle",
    lastActivity: "desconhecido",
    avatarInitial: "S",
    tasks: [
      { id: "t1", title: "Monitorar logs da VPS", status: "in_progress", agentId: "sentinela", agentName: "Sentinela" },
      { id: "t2", title: "Verificar certificados SSL", status: "done", agentId: "sentinela", agentName: "Sentinela" },
    ],
  },
];

export function getAgent(id: string): Agent | undefined {
  return AGENTS.find((a) => a.id === id);
}
