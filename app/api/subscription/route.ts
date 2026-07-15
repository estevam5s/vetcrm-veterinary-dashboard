import { NextResponse } from 'next/server'
import { stripe, admin, getUser, APP } from '@/lib/api/helpers'

export async function POST(req: Request) {
  const user = await getUser()
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })

  const body = await req.json().catch(() => ({}))
  const action = body.action
  const db = admin()
  const { data: sub } = await db.from('subscriptions').select('*').eq('user_id', user.id).single()
  if (!sub) return NextResponse.json({ error: 'no_subscription' }, { status: 404 })

  try {
    if (action === 'cancel') {
      await db.from('cancellation_feedback').insert({ user_id: user.id, plan_slug: sub.plan_slug, reason: body.reason || null, comment: body.comment || null })
      if (sub.stripe_subscription_id) await stripe.subscriptions.update(sub.stripe_subscription_id, { cancel_at_period_end: true })
      await db.from('subscriptions').update({ cancel_at_period_end: true, canceled_at: new Date().toISOString() }).eq('user_id', user.id)
      await db.from('audit_logs').insert({ actor: user.id, actor_email: user.email, action: 'subscription_cancel', target: sub.plan_slug })
      return NextResponse.json({ ok: true, message: 'Assinatura será cancelada no fim do período pago.' })
    }

    if (action === 'reactivate') {
      if (sub.stripe_subscription_id) await stripe.subscriptions.update(sub.stripe_subscription_id, { cancel_at_period_end: false })
      await db.from('subscriptions').update({ cancel_at_period_end: false, canceled_at: null }).eq('user_id', user.id)
      return NextResponse.json({ ok: true, message: 'Assinatura reativada.' })
    }

    if (action === 'change') {
      const targetSlug = body.plan_slug
      const cycle = body.cycle || sub.billing_cycle || 'monthly'
      const { data: target } = await db.from('plans').select('*').eq('slug', targetSlug).single()
      const { data: current } = await db.from('plans').select('*').eq('slug', sub.plan_slug).single()
      if (!target || target.billing_type === 'free') return NextResponse.json({ error: 'invalid_target' }, { status: 400 })
      const newPrice = cycle === 'yearly' ? target.stripe_price_yearly : target.stripe_price_monthly
      if (!newPrice) return NextResponse.json({ error: 'price_not_configured' }, { status: 400 })
      if (!sub.stripe_subscription_id) return NextResponse.json({ error: 'no_active_subscription', checkout: true }, { status: 409 })

      const stripeSub = await stripe.subscriptions.retrieve(sub.stripe_subscription_id)
      const itemId = stripeSub.items.data[0].id
      const isUpgrade = Number(target.monthly_price) >= Number(current?.monthly_price || 0)

      if (isUpgrade) {
        await stripe.subscriptions.update(sub.stripe_subscription_id, {
          items: [{ id: itemId, price: newPrice }], proration_behavior: 'always_invoice',
          metadata: { user_id: user.id, plan_slug: targetSlug, cycle, app: APP },
        })
        await db.from('subscriptions').update({ plan_slug: targetSlug, billing_cycle: cycle, pending_plan_slug: null, pending_cycle: null, pending_effective_at: null }).eq('user_id', user.id)
        return NextResponse.json({ ok: true, message: `Upgrade para ${target.name} aplicado imediatamente.` })
      }

      const periodEnd = (stripeSub as any).current_period_end
      const curPrice = cycle === 'yearly' ? current.stripe_price_yearly : current.stripe_price_monthly
      const schedule = await stripe.subscriptionSchedules.create({ from_subscription: sub.stripe_subscription_id })
      await stripe.subscriptionSchedules.update(schedule.id, {
        end_behavior: 'release',
        phases: [
          { items: [{ price: curPrice, quantity: 1 }], start_date: (schedule as any).phases[0].start_date, end_date: periodEnd },
          { items: [{ price: newPrice, quantity: 1 }], metadata: { user_id: user.id, plan_slug: targetSlug, cycle, app: APP } },
        ],
      })
      await db.from('subscriptions').update({ pending_plan_slug: targetSlug, pending_cycle: cycle, pending_effective_at: new Date(periodEnd * 1000).toISOString() }).eq('user_id', user.id)
      return NextResponse.json({ ok: true, message: `Downgrade para ${target.name} agendado para o próximo ciclo.` })
    }

    if (action === 'delete_account') {
      // Cancela imediatamente, registra feedback e remove a conta (libera o e-mail)
      await db.from('cancellation_feedback').insert({ user_id: user.id, plan_slug: sub.plan_slug, reason: body.reason || 'delete_account', comment: body.comment || null })
      if (sub.stripe_subscription_id) { try { await stripe.subscriptions.cancel(sub.stripe_subscription_id) } catch {} }
      await db.from('audit_logs').insert({ actor: user.id, actor_email: user.email, level: 'warn', action: 'account_deleted', target: user.email })
      await db.auth.admin.deleteUser(user.id) // cascata remove profile/subscription/dados
      return NextResponse.json({ ok: true, message: 'Conta excluída. Sentiremos sua falta.' })
    }

    return NextResponse.json({ error: 'unknown_action' }, { status: 400 })
  } catch (e: any) {
    return NextResponse.json({ error: 'stripe_error', message: e.message }, { status: 500 })
  }
}
