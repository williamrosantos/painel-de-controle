"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Task } from "@/types";

interface Props {
  task: Task;
  isOverlay?: boolean;
}

export function KanbanCard({ task, isOverlay }: Props) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
      }}
      className={cn(
        "flex items-start gap-2 rounded-card bg-canvas p-3 shadow-card",
        isDragging && "opacity-40",
        isOverlay && "rotate-1 shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_6px_16px_rgba(0,0,0,0.12)]",
      )}
    >
      <button
        {...attributes}
        {...listeners}
        className="mt-0.5 shrink-0 cursor-grab text-gray-400 active:cursor-grabbing"
        tabIndex={-1}
      >
        <GripVertical size={14} />
      </button>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium leading-snug tracking-card text-ink">
          {task.title}
        </p>
        <p className="mt-1 text-xs text-gray-500">{task.agentName}</p>
      </div>
    </div>
  );
}
