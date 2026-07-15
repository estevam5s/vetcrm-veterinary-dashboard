import { NextResponse } from 'next/server'
import { admin, getUser, isAdmin } from '@/lib/api/helpers'

export async function POST(req: Request) {
  const user = await getUser()
  if (!user || !(await isAdmin(user.id))) return NextResponse.json({ error: 'forbidden' }, { status: 403 })

  const body = await req.json().catch(() => ({}))
  const action = body.action
  const db = admin()

  try {
    if (action === 'create_user') {
      const { email, password, full_name, plan = 'enterprise', make_admin = false } = body
      if (!email || !password) return NextResponse.json({ error: 'email_password_required' }, { status: 400 })
      const { data: created, error } = await db.auth.admin.createUser({
        email, password, email_confirm: true, user_metadata: { full_name: full_name || '' }, app_metadata: make_admin ? { role: 'admin' } : {},
      })
      if (error) return NextResponse.json({ error: error.message }, { status: 400 })
      const uid = created.user.id
      await db.from('profiles').update({ role: make_admin ? 'admin' : 'user', plan_slug: plan, full_name: full_name || null }).eq('id', uid)
      await db.from('subscriptions').upsert({ user_id: uid, plan_slug: plan, status: 'active', billing_cycle: 'yearly' }, { onConflict: 'user_id' })
      await db.from('audit_logs').insert({ actor: user.id, actor_email: user.email, action: 'create_user', target: email, meta: { plan, make_admin } })
      return NextResponse.json({ ok: true, id: uid })
    }
    if (action === 'set_plan') {
      await db.from('subscriptions').upsert({ user_id: body.user_id, plan_slug: body.plan, status: 'active', billing_cycle: 'yearly' }, { onConflict: 'user_id' })
      await db.from('profiles').update({ plan_slug: body.plan }).eq('id', body.user_id)
      await db.from('audit_logs').insert({ actor: user.id, actor_email: user.email, action: 'set_plan', target: body.user_id, meta: { plan: body.plan } })
      return NextResponse.json({ ok: true })
    }
    if (action === 'delete_user') {
      await db.auth.admin.deleteUser(body.user_id)
      await db.from('audit_logs').insert({ actor: user.id, actor_email: user.email, level: 'warn', action: 'delete_user', target: body.user_id })
      return NextResponse.json({ ok: true })
    }
    if (action === 'reply_support') {
      const patch: any = { admin_reply: body.reply || null }
      if (body.resolve !== undefined) patch.status = body.resolve ? 'resolved' : 'open'
      await db.from('support_messages').update(patch).eq('id', body.id)
      await db.from('audit_logs').insert({ actor: user.id, actor_email: user.email, action: 'reply_support', target: body.id })
      return NextResponse.json({ ok: true })
    }
    return NextResponse.json({ error: 'unknown_action' }, { status: 400 })
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
