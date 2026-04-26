import { Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { StatusBadge } from "@/components/ui/badge";
import type { Agent } from "@/types";

export function AgentStatusCard({ agent }: { agent: Agent }) {
  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-start justify-between">
        <Avatar initial={agent.avatarInitial} />
        <StatusBadge status={agent.status} />
      </div>

      <div>
        <h3 className="text-base font-semibold tracking-tight text-ink">
          {agent.name}
        </h3>
        <p className="mt-1 text-sm text-gray-600">{agent.description}</p>
      </div>

      <div className="flex items-center gap-1.5 text-xs text-gray-500">
        <Clock size={12} />
        <span>{agent.lastActivity}</span>
      </div>
    </Card>
  );
}
