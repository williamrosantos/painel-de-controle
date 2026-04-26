import { Building2 } from "lucide-react";

export function Office3DPlaceholder() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-card border border-dashed border-gray-100 py-24 text-center">
      <div className="flex size-12 items-center justify-center rounded-card bg-gray-50 shadow-border">
        <Building2 size={24} className="text-gray-400" />
      </div>
      <div>
        <p className="font-semibold text-ink">Escritório 3D</p>
        <p className="mt-1 text-sm text-gray-500">
          Visualização interativa dos agentes — disponível em breve.
        </p>
      </div>
      <span className="font-mono text-xs uppercase tracking-wide text-gray-400">
        React Three Fiber · Fase 2
      </span>
    </div>
  );
}
