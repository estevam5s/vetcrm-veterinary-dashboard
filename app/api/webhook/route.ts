import { NextResponse } from 'next/server'
import { stripe, admin } from '@/lib/api/helpers'
import { sendEmail, emails, resolveEmailByCustomer } from '@/lib/email'

export const runtime = 'nodejs'

async function freePlanSlug(db: any) {
  const { data } = await db.from('plans').select('slug').eq('billing_type', 'free').order('sort_order').limit(1).single()
  return data?.slug || 'inicial'
}
async function planFromPrice(db: any, priceId?: string) {
  if (!priceId) return null
  const { data } = await db.from('plans').select('slug,billing_type')
    .or(`stripe_price_monthly.eq.${priceId},stripe_price_yearly.eq.${priceId}`).limit(1).single()
  return data || null
}

async function syncSubscription(db: any, s: any) {
  const priceId = s.items?.data?.[0]?.price?.id
  const plan = await planFromPrice(db, priceId)
  const interval = s.items?.data?.[0]?.price?.recurring?.interval
  const patch: any = {
    status: s.status,
    billing_cycle: interval === 'year' ? 'yearly' : 'monthly',
    stripe_subscription_id: s.id,
    stripe_customer_id: s.customer,
    current_period_start: s.current_period_start ? new Date(s.current_period_start * 1000).toISOString() : null,
    current_period_end: s.current_period_end ? new Date(s.current_period_end * 1000).toISOString() : null,
    trial_end: s.trial_end ? new Date(s.trial_end * 1000).toISOString() : null,
    cancel_at_period_end: !!s.cancel_at_period_end,
  }
  if (plan) patch.plan_slug = plan.slug
  const uid = s.metadata?.user_id
  if (uid) await db.from('subscriptions').update(patch).eq('user_id', uid)
  else await db.from('subscriptions').update(patch).eq('stripe_customer_id', s.customer)
}

export async function POST(req: Request) {
  const sig = req.headers.get('stripe-signature') || ''
  const body = await req.text()
  let event: any
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!)
  } catch (err: any) {
    return new NextResponse(`Webhook signature error: ${err.message}`, { status: 400 })
  }

  const db = admin()
  const { error: dup } = await db.from('payment_events').insert({ stripe_event_id: event.id, type: event.type, payload: event.data.object })
  if (dup && (dup as any).code === '23505') return NextResponse.json({ received: true, duplicate: true })

  try {
    switch (event.type) {
      case 'customer.subscription.created':
      case 'customer.subscription.updated':
        await syncSubscription(db, event.data.object); break
      case 'customer.subscription.deleted': {
        const s = event.data.object
        await db.from('subscriptions').update({
          plan_slug: await freePlanSlug(db), status: 'canceled', billing_cycle: 'free',
          stripe_subscription_id: null, cancel_at_period_end: false,
          pending_plan_slug: null, pending_cycle: null, pending_effective_at: null,
        }).eq('stripe_customer_id', s.customer)
        { const to = await resolveEmailByCustomer(db, s.customer); if (to) await sendEmail({ to, ...emails.cancellation() }) }
        break
      }
      case 'invoice.paid':
      case 'invoice.payment_succeeded': {
        const inv = event.data.object
        const { data: sub } = await db.from('subscriptions').select('user_id,plan_slug').eq('stripe_customer_id', inv.customer).maybeSingle()
        await db.from('payments').upsert({
          user_id: sub?.user_id || null, stripe_invoice_id: inv.id, stripe_customer_id: inv.customer,
          amount: (inv.amount_paid || 0) / 100, currency: inv.currency, status: inv.status,
          plan_slug: sub?.plan_slug || null, invoice_url: inv.hosted_invoice_url,
          period_start: inv.period_start ? new Date(inv.period_start * 1000).toISOString() : null,
          period_end: inv.period_end ? new Date(inv.period_end * 1000).toISOString() : null,
        }, { onConflict: 'stripe_invoice_id' })
        break
      }
      case 'invoice.payment_failed': {
        const inv = event.data.object
        if (inv.customer) await db.from('subscriptions').update({ status: 'past_due' }).eq('stripe_customer_id', inv.customer)
        { const to = await resolveEmailByCustomer(db, inv.customer); if (to) await sendEmail({ to, ...emails.dunning() }) }
        break
      }
    }
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
  return NextResponse.json({ received: true })
}
