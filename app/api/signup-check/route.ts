import { NextResponse } from 'next/server'
import { promises as dns } from 'dns'
import { admin, clientIp, rateLimit, tooMany } from '@/lib/api/helpers'

const MAX_PER_IP = Number(process.env.SIGNUP_MAX_PER_IP || 3)
const WINDOW_DAYS = Number(process.env.SIGNUP_WINDOW_DAYS || 7)

async function emailIsReal(email: string) {
  const domain = String(email).split('@')[1]
  if (!domain) return false
  try {
    const mx = await dns.resolveMx(domain).catch(() => [] as any[])
    if (mx && mx.length) return true
    const a = await dns.resolve(domain).catch(() => [] as any[])
    return a && a.length > 0
  } catch { return false }
}

export async function POST(req: Request) {
  const ip = clientIp(req)
  if (!rateLimit(`signupchk:${ip}`, 30, 60_000)) return tooMany()
  const { email, mode } = await req.json().catch(() => ({}))
  const db = admin()

  if (mode === 'log') {
    await db.from('signup_log').insert({ ip, email: email || null })
    return NextResponse.json({ ok: true })
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, reason: 'invalid_format', message: 'E-mail inválido.' })
  }
  if (!(await emailIsReal(email))) {
    return NextResponse.json({ ok: false, reason: 'email_unreachable', message: 'Este domínio de e-mail não recebe mensagens.' })
  }
  const { data: prof } = await db.from('profiles').select('id').eq('email', email).maybeSingle()
  if (prof) return NextResponse.json({ ok: false, reason: 'email_exists', message: 'Já existe uma conta com este e-mail.' })

  const since = new Date(Date.now() - WINDOW_DAYS * 864e5).toISOString()
  const { count } = await db.from('signup_log').select('id', { count: 'exact', head: true }).eq('ip', ip).gte('created_at', since)
  if ((count || 0) >= MAX_PER_IP) {
    return NextResponse.json({ ok: false, reason: 'ip_limit', message: 'Muitas contas criadas a partir desta rede. Tente novamente mais tarde.' })
  }
  return NextResponse.json({ ok: true })
}
