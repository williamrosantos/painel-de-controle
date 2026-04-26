"use client";

import { useState } from "react";
import {
  DndContext,
  DragOverlay,
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import { KanbanColumn } from "./kanban-column";
import { KanbanCard } from "./kanban-card";
import type { Task, TaskStatus } from "@/types";

const COLUMNS: { id: TaskStatus; label: string }[] = [
  { id: "todo", label: "A fazer" },
  { id: "in_progress", label: "Em andamento" },
  { id: "done", label: "Concluído" },
];

function grouped(tasks: Task[]): Record<TaskStatus, Task[]> {
  return {
    todo: tasks.filter((t) => t.status === "todo"),
    in_progress: tasks.filter((t) => t.status === "in_progress"),
    done: tasks.filter((t) => t.status === "done"),
  };
}

export function KanbanBoard({ initialTasks }: { initialTasks: Task[] }) {
  const [tasks, setTasks] = useState(initialTasks);
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  const columns = grouped(tasks);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
  );

  function handleDragStart({ active }: DragStartEvent) {
    setActiveTask(tasks.find((t) => t.id === active.id) ?? null);
  }

  async function handleDragEnd({ active, over }: DragEndEvent) {
    setActiveTask(null);
    if (!over || active.id === over.id) return;

    const activeTask = tasks.find((t) => t.id === active.id);
    if (!activeTask) return;

    // over.id is either a task id or a column status id
    const overTask = tasks.find((t) => t.id === over.id);
    const targetStatus: TaskStatus | undefined = overTask?.status
      ?? (COLUMNS.some((c) => c.id === over.id) ? (over.id as TaskStatus) : undefined);

    if (!targetStatus) return;

    if (activeTask.status === targetStatus) {
      // Same column: reorder
      const col = columns[targetStatus];
      const oldIndex = col.findIndex((t) => t.id === active.id);
      const newIndex = col.findIndex((t) => t.id === over.id);
      if (oldIndex !== -1 && newIndex !== -1) {
        const reordered = arrayMove(col, oldIndex, newIndex);
        setTasks((prev) => [
          ...prev.filter((t) => t.status !== targetStatus),
          ...reordered,
        ]);
      }
      return;
    }

    // Different column: move and update status
    setTasks((prev) =>
      prev.map((t) => (t.id === activeTask.id ? { ...t, status: targetStatus } : t)),
    );

    try {
      await fetch(`/api/agents/${activeTask.agentId}/tasks/${activeTask.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: targetStatus }),
      });
    } catch (err) {
      console.error("[Kanban] Failed to persist:", err);
    }
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-6">
        {COLUMNS.map((col) => (
          <KanbanColumn
            key={col.id}
            id={col.id}
            label={col.label}
            tasks={columns[col.id]}
          />
        ))}
      </div>
      <DragOverlay>
        {activeTask ? <KanbanCard task={activeTask} isOverlay /> : null}
      </DragOverlay>
    </DndContext>
  );
}
