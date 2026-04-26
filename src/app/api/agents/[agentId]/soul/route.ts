import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import type { NextRequest } from "next/server";
import { readSoul, writeSoul } from "@/lib/vps/soul";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ agentId: string }> },
) {
  const token = await getToken({ req: request, secret: process.env.AUTH_SECRET });
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { agentId } = await params;
  try {
    const data = await readSoul(agentId);
    return NextResponse.json(data);
  } catch (err) {
    console.error("[GET /soul]", err);
    return NextResponse.json({ error: "Falha ao ler SOUL.md" }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ agentId: string }> },
) {
  const token = await getToken({ req: request, secret: process.env.AUTH_SECRET });
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { agentId } = await params;
  const body = await request.json();

  if (typeof body.content !== "string") {
    return NextResponse.json({ error: "content é obrigatório" }, { status: 400 });
  }

  try {
    await writeSoul(agentId, body.content as string);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[PUT /soul]", err);
    return NextResponse.json({ error: "Falha ao salvar SOUL.md" }, { status: 500 });
  }
}
