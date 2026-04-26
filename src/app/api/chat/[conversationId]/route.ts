import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import type { NextRequest } from "next/server";
import { getConversation } from "@/lib/vps/chat";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ conversationId: string }> },
) {
  const token = await getToken({ req: request, secret: process.env.AUTH_SECRET });
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { conversationId } = await params;
  const conv = getConversation(conversationId);
  if (!conv) return NextResponse.json({ error: "Conversation not found" }, { status: 404 });
  return NextResponse.json(conv);
}
