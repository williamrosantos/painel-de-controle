import { AGENTS } from "@/lib/agents";
import { AgentStatusCard } from "./agent-status-card";

export function AgentList() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {AGENTS.map((agent) => (
        <AgentStatusCard key={agent.id} agent={agent} />
      ))}
    </div>
  );
}
