import { AgentList } from "@/components/agents/agent-list";
import { AGENTS } from "@/lib/agents";

export default function AgentsPage() {
  const online = AGENTS.filter((a) => a.status === "online").length;

  return (
    <div className="mx-auto max-w-[1200px] px-8 py-12">
      <header className="mb-10">
        <h1 className="font-sans text-4xl font-semibold leading-none tracking-heading text-ink">
          Agentes
        </h1>
        <p className="mt-3 text-base text-gray-600">
          {online} de {AGENTS.length} agentes online agora.
        </p>
      </header>

      <AgentList />
    </div>
  );
}
