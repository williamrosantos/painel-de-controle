import { LayoutDashboard, Bot, KanbanSquare, MessageSquare, Sparkles, Building2, Settings } from "lucide-react";
import { NavLink } from "./nav-link";
import { Separator } from "@/components/ui/separator";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Visão Geral", icon: <LayoutDashboard size={16} /> },
  { href: "/dashboard/agents", label: "Agentes", icon: <Bot size={16} /> },
  { href: "/dashboard/tasks", label: "Tarefas", icon: <KanbanSquare size={16} /> },
  { href: "/dashboard/chat", label: "Chat", icon: <MessageSquare size={16} /> },
  { href: "/dashboard/soul", label: "Almas", icon: <Sparkles size={16} /> },
  { href: "/dashboard/office", label: "Escritório 3D", icon: <Building2 size={16} /> },
  { href: "/dashboard/settings", label: "Configurações", icon: <Settings size={16} /> },
];

export function Sidebar() {
  return (
    <aside className="flex w-60 shrink-0 flex-col border-r border-gray-100 bg-canvas">
      <div className="px-4 py-5">
        <div className="flex items-center gap-2">
          <div className="flex size-7 items-center justify-center rounded-[6px] bg-ink">
            <span className="text-xs font-bold text-canvas">MC</span>
          </div>
          <span className="text-sm font-semibold tracking-tight text-ink">
            Mission Control
          </span>
        </div>
      </div>

      <Separator />

      <nav className="flex flex-col gap-1 p-3">
        {NAV_ITEMS.map((item) => (
          <NavLink key={item.href} href={item.href} icon={item.icon}>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
