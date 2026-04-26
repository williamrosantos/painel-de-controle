import { MetricCard } from "@/components/dashboard/metric-card";
import { AgentList } from "@/components/agents/agent-list";
import { getAgents } from "@/lib/vps/agents";
import { getVpsMetrics } from "@/lib/vps/metrics";
import { getOpenRouterUsage } from "@/lib/openrouter";

function fmtMem(usedMb: number, totalMb: number): string {
  const used = (usedMb / 1024).toFixed(1);
  const total = (totalMb / 1024).toFixed(0);
  return `${used} / ${total} GB`;
}

function fmtDisk(usedGb: number, totalGb: number): string {
  return `${usedGb} / ${totalGb} GB`;
}

function fmtUsd(usd: number): string {
  return `$${usd.toFixed(2)}`;
}

export default async function DashboardPage() {
  const [agentsResult, metricsResult, openrouterResult] =
    await Promise.allSettled([
      getAgents(),
      getVpsMetrics(),
      getOpenRouterUsage(),
    ]);

  const agents = agentsResult.status === "fulfilled" ? agentsResult.value : [];
  const online = agents.filter((a) => a.status === "online").length;

  const metrics =
    metricsResult.status === "fulfilled" ? metricsResult.value : null;
  const openrouter =
    openrouterResult.status === "fulfilled" ? openrouterResult.value : null;

  const vpsHint = !process.env.VPS_HOST ? "Configure VPS_HOST para ativar" : undefined;
  const orHint = !process.env.OPENROUTER_API_KEY ? "Configure OPENROUTER_API_KEY" : undefined;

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

      <section className="mb-16 grid grid-cols-2 gap-6 md:grid-cols-3">
        <MetricCard label="Agentes ativos" value={String(online)} />
        <MetricCard label="Total de agentes" value={String(agents.length)} />
        <MetricCard
          label="CPU VPS"
          value={metrics ? `${metrics.cpuPercent}%` : "—"}
          hint={vpsHint}
        />
        <MetricCard
          label="RAM VPS"
          value={
            metrics
              ? fmtMem(metrics.memUsedMb, metrics.memTotalMb)
              : "—"
          }
          hint={vpsHint}
        />
        <MetricCard
          label="Disco VPS"
          value={
            metrics
              ? fmtDisk(metrics.diskUsedGb, metrics.diskTotalGb)
              : "—"
          }
          hint={vpsHint}
        />
        <MetricCard
          label="OpenRouter"
          value={openrouter ? fmtUsd(openrouter.usageUsd) : "—"}
          hint={
            openrouter?.limitUsd
              ? `limite ${fmtUsd(openrouter.limitUsd)}`
              : orHint
          }
        />
      </section>

      <section>
        <h2 className="mb-6 font-sans text-2xl font-semibold tracking-card text-ink">
          Agentes
        </h2>
        <AgentList agents={agents} />
      </section>
    </div>
  );
}
