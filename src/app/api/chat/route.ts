import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import type { NextRequest } from "next/server";
import { randomUUID } from "crypto";
import { sendMessage } from "@/lib/vps/chat";

export async function POST(request: NextRequest) {
  const token = await getToken({ req: request, secret: process.env.AUTH_SECRET });
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const { agentId, agentName, message, conversationId } = body as {
    agentId?: string;
    agentName?: string;
    message?: string;
    conversationId?: string;
  };

  if (!agentId || !agentName || !message) {
    return NextResponse.json(
      { error: "agentId, agentName e message são obrigatórios" },
      { status: 400 },
    );
  }

  const convId = conversationId ?? randomUUID();
  const conv = await sendMessage(convId, agentId, agentName, message);
  return NextResponse.json(conv);
}
