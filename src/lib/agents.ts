import type { Agent } from "@/types";

export const AGENTS: Agent[] = [
  {
    id: "sentinela",
    name: "Sentinela",
    description: "Monitoramento e segurança da operação.",
    status: "online",
    lastActivity: "há 2 minutos",
    avatarInitial: "S",
  },
  {
    id: "thor",
    name: "Thor",
    description: "Automação de tarefas e integrações.",
    status: "online",
    lastActivity: "há 5 minutos",
    avatarInitial: "T",
  },
  {
    id: "picoclaw",
    name: "PicoClaw",
    description: "Agente da esposa — atendimento e marketing.",
    status: "idle",
    lastActivity: "há 1 hora",
    avatarInitial: "P",
  },
];

export function getAgent(id: string): Agent | undefined {
  return AGENTS.find((a) => a.id === id);
}
