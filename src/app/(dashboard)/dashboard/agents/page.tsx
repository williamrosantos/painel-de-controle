import { AgentList } from "@/components/agents/agent-list";
import { getAgents } from "@/lib/vps/agents";

export default async function AgentsPage() {
  const agents = await getAgents();
  const online = agents.filter((a) => a.status === "online").length;

  return (
    <div className="mx-auto max-w-[1200px] px-8 py-12">
      <header className="mb-10">
        <h1 className="font-sans text-4xl font-semibold leading-none tracking-heading text-ink">
          Agentes
        </h1>
        <p className="mt-3 text-base text-gray-600">
          {online} de {agents.length} agentes online agora.
        </p>
      </header>

      <AgentList agents={agents} />
    </div>
  );
}
