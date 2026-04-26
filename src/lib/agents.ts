import type { Agent } from "@/types";

export const AGENTS: Agent[] = [
  {
    id: "sentinela",
    name: "Sentinela",
    description: "Monitoramento e segurança da operação.",
    status: "online",
    lastActivity: "há 2 minutos",
    avatarInitial: "S",
    tasks: [
      { id: "t1", title: "Monitorar logs da VPS", status: "in_progress", agentId: "sentinela", agentName: "Sentinela" },
      { id: "t2", title: "Verificar certificados SSL", status: "done", agentId: "sentinela", agentName: "Sentinela" },
    ],
  },
  {
    id: "thor",
    name: "Thor",
    description: "Automação de tarefas e integrações.",
    status: "online",
    lastActivity: "há 5 minutos",
    avatarInitial: "T",
    tasks: [
      { id: "t3", title: "Processar webhook Telegram", status: "in_progress", agentId: "thor", agentName: "Thor" },
      { id: "t4", title: "Enviar relatório diário", status: "todo", agentId: "thor", agentName: "Thor" },
    ],
  },
  {
    id: "picoclaw",
    name: "PicoClaw",
    description: "Agente da esposa — atendimento e marketing.",
    status: "idle",
    lastActivity: "há 1 hora",
    avatarInitial: "P",
    tasks: [
      { id: "t5", title: "Responder clientes no Instagram", status: "todo", agentId: "picoclaw", agentName: "PicoClaw" },
      { id: "t6", title: "Gerar post semanal", status: "todo", agentId: "picoclaw", agentName: "PicoClaw" },
    ],
  },
];

export function getAgent(id: string): Agent | undefined {
  return AGENTS.find((a) => a.id === id);
}
