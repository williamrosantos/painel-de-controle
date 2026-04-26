"use client";

import { Activity, LogOut, Moon, Sun } from "lucide-react";
import { signOut, useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useTheme } from "@/components/theme-provider";

export function Topbar() {
  const { data: session } = useSession();
  const { theme, toggle } = useTheme();
  const name = session?.user?.name ?? "—";

  return (
    <header className="flex h-14 shrink-0 items-center justify-between bg-canvas px-6">
      <div className="flex items-center gap-2">
        <Activity size={14} className="text-gray-400" />
        <span className="font-mono text-xs uppercase tracking-wide text-gray-500">
          VPS Status
        </span>
        <span className="font-mono text-xs text-gray-400">— Fase 2</span>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-sm font-medium text-gray-500">{name}</span>
        <Separator className="h-4 w-px border-0 bg-gray-100" />
        <Button
          variant="ghost"
          className="px-2 py-1.5"
          onClick={toggle}
          title={theme === "dark" ? "Mudar para claro" : "Mudar para escuro"}
        >
          {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
        </Button>
        <Separator className="h-4 w-px border-0 bg-gray-100" />
        <Button
          variant="ghost"
          className="gap-1.5 px-2.5 py-1.5 text-xs"
          onClick={() => signOut({ callbackUrl: "/login" })}
        >
          <LogOut size={13} />
          Sair
        </Button>
      </div>
    </header>
  );
}
