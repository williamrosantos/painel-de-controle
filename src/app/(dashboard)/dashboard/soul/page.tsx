import { getAgents } from "@/lib/vps/agents";
import { SoulEditor } from "@/components/soul/soul-editor";

export default async function SoulPage() {
  const agents = await getAgents();

  return (
    <div className="flex h-full flex-1 flex-col gap-4 p-6">
      <div>
        <h1 className="text-lg font-semibold tracking-tight text-ink">Editor de Almas</h1>
        <p className="text-sm text-gray-500">
          Edite o <code className="rounded bg-gray-100 px-1 font-mono text-xs">SOUL.md</code> de
          cada agente diretamente via SSH.
        </p>
      </div>
      <SoulEditor agents={agents} />
    </div>
  );
}
