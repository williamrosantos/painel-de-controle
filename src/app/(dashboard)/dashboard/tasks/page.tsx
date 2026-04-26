import { getAgents } from "@/lib/vps/agents";
import { KanbanBoard } from "@/components/tasks/kanban-board";
import type { Task } from "@/types";

export default async function TasksPage() {
  const agents = await getAgents();
  const tasks: Task[] = agents.flatMap((a) => a.tasks);
  const done = tasks.filter((t) => t.status === "done").length;

  return (
    <div className="mx-auto max-w-[1200px] px-8 py-12">
      <header className="mb-10">
        <h1 className="font-sans text-4xl font-semibold leading-none tracking-heading text-ink">
          Tarefas
        </h1>
        <p className="mt-3 text-base text-gray-600">
          {done} de {tasks.length} tarefas concluídas.
        </p>
      </header>

      <KanbanBoard initialTasks={tasks} />
    </div>
  );
}
