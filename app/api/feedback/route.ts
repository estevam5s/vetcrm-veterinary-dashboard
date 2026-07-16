import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";
const TYPES = new Set(["sugestao", "critica", "elogio", "bug", "outro"]);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const message = String(body.message ?? "").trim();
    if (message.length < 3) return NextResponse.json({ error: "Mensagem muito curta." }, { status: 400 });
    const type = TYPES.has(String(body.type)) ? String(body.type) : "sugestao";
    const admin = await createAdminClient();
    const { error } = await admin.from("feedback").insert({
      name: String(body.name ?? "").trim().slice(0, 120) || null,
      email: String(body.email ?? "").trim().slice(0, 160) || null,
      type, message: message.slice(0, 4000),
      page: String(body.page ?? "").slice(0, 300) || null,
    });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Requisição inválida." }, { status: 400 });
  }
}
