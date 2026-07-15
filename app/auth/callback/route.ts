import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

// Troca o code do OAuth (Google) por uma sessão e redireciona para o app.
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get("code")
  const next = searchParams.get("next") ?? "/dashboard"
  if (code) {
    const supabase = await createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    if (!error) {
      const fwd = request.headers.get("x-forwarded-host")
      if (process.env.NODE_ENV === "development") return NextResponse.redirect(`${origin}${next}`)
      if (fwd) return NextResponse.redirect(`https://${fwd}${next}`)
      return NextResponse.redirect(`${origin}${next}`)
    }
  }
  return NextResponse.redirect(`${origin}/login?error=auth_callback`)
}
