import { MetricCard } from "@/components/dashboard/metric-card";
import { AgentList } from "@/components/agents/agent-list";

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-8 py-12">
      <header className="mb-12">
        <h1 className="font-sans text-5xl font-semibold leading-none tracking-display text-ink">
          Mission Control
        </h1>
        <p className="mt-4 text-lg font-normal text-gray-600">
          Central unificada para Sentinela, Thor, PicoClaw e os próximos
          agentes.
        </p>
      </header>

      <section className="mb-16 grid grid-cols-1 gap-6 md:grid-cols-3">
        <MetricCard label="Agentes ativos" value="3" />
        <MetricCard label="Tarefas em andamento" value="12" />
        <MetricCard
          label="Uso CPU VPS"
          value="—"
          hint="Conectar na Fase 2"
        />
      </section>

      <section>
        <h2 className="mb-6 font-sans text-2xl font-semibold tracking-card text-ink">
          Agentes
        </h2>
        <AgentList />
      </section>
    </div>
  );
}
