import { MetricCard } from "@/components/dashboard/metric-card";
import { AgentList } from "@/components/agents/agent-list";
import { getAgents } from "@/lib/vps/agents";
import { getVpsMetrics } from "@/lib/vps/metrics";
import { getOpenRouterUsage } from "@/lib/openrouter";
import type { ProviderUsage } from "@/types";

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

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-6 font-sans text-2xl font-semibold tracking-card text-ink">
      {children}
    </h2>
  );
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
  const vpsHint = !process.env.VPS_HOST
    ? "Configure VPS_HOST para ativar"
    : undefined;

  const providers: ProviderUsage[] = [];
  if (openrouterResult.status === "fulfilled") {
    providers.push(openrouterResult.value);
  }
  const totalUsd = providers.reduce((sum, p) => sum + p.usageUsd, 0);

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

      {/* Agentes */}
      <section className="mb-12">
        <SectionTitle>Agentes</SectionTitle>
        <div className="mb-8 grid grid-cols-2 gap-6 md:grid-cols-3">
          <MetricCard label="Ativos" value={String(online)} />
          <MetricCard label="Total" value={String(agents.length)} />
        </div>
        <AgentList agents={agents} />
      </section>

      {/* VPS */}
      <section className="mb-12">
        <SectionTitle>VPS</SectionTitle>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3">
          <MetricCard
            label="CPU"
            value={metrics ? `${metrics.cpuPercent}%` : "—"}
            hint={vpsHint}
          />
          <MetricCard
            label="RAM"
            value={metrics ? fmtMem(metrics.memUsedMb, metrics.memTotalMb) : "—"}
            hint={vpsHint}
          />
          <MetricCard
            label="Disco"
            value={metrics ? fmtDisk(metrics.diskUsedGb, metrics.diskTotalGb) : "—"}
            hint={vpsHint}
          />
        </div>
      </section>

      {/* Custos IA */}
      <section className="mb-12">
        <SectionTitle>Custos IA</SectionTitle>
        <div className="grid grid-cols-2 gap-6 md:grid-cols-3">
          <MetricCard
            label="OpenRouter"
            value={
              openrouterResult.status === "fulfilled"
                ? fmtUsd(openrouterResult.value.usageUsd)
                : "—"
            }
            hint={
              openrouterResult.status === "fulfilled"
                ? openrouterResult.value.limitUsd != null
                  ? `limite ${fmtUsd(openrouterResult.value.limitUsd)}`
                  : undefined
                : "Configure OPENROUTER_API_KEY"
            }
          />
          <MetricCard
            label="Anthropic"
            value="—"
            hint="Ver em console.anthropic.com/usage"
          />
          <MetricCard
            label="Total"
            value={providers.length > 0 ? fmtUsd(totalUsd) : "—"}
            hint={providers.length === 0 ? "Nenhum provider configurado" : undefined}
          />
        </div>
      </section>
    </div>
  );
}
