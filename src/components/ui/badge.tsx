import { cn } from "@/lib/utils";
import type { AgentStatus } from "@/types";

const statusConfig: Record<AgentStatus, { label: string; className: string }> =
  {
    online: {
      label: "Online",
      className: "bg-[#ebfff3] text-[#007a33] dark:bg-[#0a2e18] dark:text-[#4ade80]",
    },
    idle: {
      label: "Inativo",
      className: "bg-[#fffbeb] text-[#b45309] dark:bg-[#2e1800] dark:text-[#fbbf24]",
    },
    offline: {
      label: "Offline",
      className: "bg-gray-50 text-gray-500",
    },
    error: {
      label: "Erro",
      className: "bg-[#fff1f0] text-ship dark:bg-[#2e0808] dark:text-[#f87171]",
    },
  };

interface BadgeProps {
  status: AgentStatus;
  className?: string;
}

export function StatusBadge({ status, className }: BadgeProps) {
  const config = statusConfig[status];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-pill px-2.5 py-0.5 text-xs font-medium",
        config.className,
        className,
      )}
    >
      {config.label}
    </span>
  );
}

export function Badge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-pill bg-badge-bg px-2.5 py-0.5 text-xs font-medium text-badge-text",
        className,
      )}
    >
      {children}
    </span>
  );
}
