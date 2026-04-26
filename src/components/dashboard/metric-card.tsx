import { Card } from "@/components/ui/card";

interface MetricCardProps {
  label: string;
  value: string;
  hint?: string;
}

export function MetricCard({ label, value, hint }: MetricCardProps) {
  return (
    <Card>
      <div className="font-mono text-xs uppercase tracking-wide text-gray-500">
        {label}
      </div>
      <div className="mt-3 font-sans text-5xl font-semibold leading-none tracking-display text-ink">
        {value}
      </div>
      {hint && <div className="mt-2 text-sm text-gray-600">{hint}</div>}
    </Card>
  );
}
