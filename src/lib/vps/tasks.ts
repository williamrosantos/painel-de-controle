import path from "path";
import fs from "fs";
import type { TaskStatus } from "@/types";

export async function updateTaskStatus(
  agentId: string,
  taskId: string,
  status: TaskStatus,
): Promise<void> {
  const dir = process.env.OPENCLAW_DIR ?? "./mock-data/openclaw";
  const filePath = path.resolve(process.cwd(), dir, "agents", `${agentId}.json`);
  const raw = JSON.parse(fs.readFileSync(filePath, "utf-8"));
  const task = (raw.tasks ?? []).find((t: { id: string }) => t.id === taskId);
  if (!task) throw new Error(`Task ${taskId} not found in agent ${agentId}`);
  task.status = status;
  fs.writeFileSync(filePath, JSON.stringify(raw, null, 2), "utf-8");
}
