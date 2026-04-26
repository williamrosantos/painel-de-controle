import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";
import { Separator } from "@/components/ui/separator";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-canvas">
      <Sidebar />
      <Separator className="h-auto w-px border-0 bg-gray-100" />
      <div className="flex flex-1 flex-col">
        <Topbar />
        <Separator />
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
