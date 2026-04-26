import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import type { NextRequest } from "next/server";
import { updateTaskStatus } from "@/lib/vps/tasks";
import type { TaskStatus } from "@/types";

const VALID_STATUSES: TaskStatus[] = ["todo", "in_progress", "done"];

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ agentId: string; taskId: string }> },
) {
  const token = await getToken({ req: request, secret: process.env.AUTH_SECRET });
  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { agentId, taskId } = await params;
  const body = await request.json();
  const status = body.status as TaskStatus;

  if (!VALID_STATUSES.includes(status)) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  try {
    await updateTaskStatus(agentId, taskId, status);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[PATCH /api/agents/tasks]", err);
    return NextResponse.json({ error: "Failed to update task" }, { status: 500 });
  }
}
