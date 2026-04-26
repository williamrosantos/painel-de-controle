import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-8 py-12">
      <header className="mb-10">
        <h1 className="font-sans text-4xl font-semibold leading-none tracking-heading text-ink">
          Configurações
        </h1>
        <p className="mt-3 text-base text-gray-600">
          Variáveis de ambiente e integrações do painel.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Card>
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-ink">Auth</h3>
            <Badge>Configurado</Badge>
          </div>
          <p className="mt-2 text-sm text-gray-600">
            Login com senha via NextAuth. Configure <code className="rounded bg-gray-50 px-1 py-0.5 font-mono text-xs">ADMIN_PASSWORD</code> e{" "}
            <code className="rounded bg-gray-50 px-1 py-0.5 font-mono text-xs">AUTH_SECRET</code> no <code className="rounded bg-gray-50 px-1 py-0.5 font-mono text-xs">.env.local</code>.
          </p>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-ink">VPS / OpenClaw</h3>
            <Badge className="bg-[#fffbeb] text-[#b45309]">Fase 2</Badge>
          </div>
          <p className="mt-2 text-sm text-gray-600">
            Integração via SSH/SFTP com <code className="rounded bg-gray-50 px-1 py-0.5 font-mono text-xs">OPENCLAW_DIR</code>. Disponível na Fase 2.
          </p>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-ink">OpenRouter</h3>
            <Badge className="bg-[#fffbeb] text-[#b45309]">Fase 2</Badge>
          </div>
          <p className="mt-2 text-sm text-gray-600">
            Métricas de gasto de tokens dos agentes via API do OpenRouter.
          </p>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-ink">Deploy VPS</h3>
            <Badge className="bg-[#fffbeb] text-[#b45309]">Fase 3</Badge>
          </div>
          <p className="mt-2 text-sm text-gray-600">
            Docker + Caddy/Nginx para publicar o painel na VPS KingHost.
          </p>
        </Card>
      </div>
    </div>
  );
}
