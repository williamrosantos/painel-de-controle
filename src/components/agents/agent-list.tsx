import { AgentStatusCard } from "./agent-status-card";
import type { Agent } from "@/types";

export function AgentList({ agents }: { agents: Agent[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {agents.map((agent) => (
        <AgentStatusCard key={agent.id} agent={agent} />
      ))}
    </div>
  );
}
