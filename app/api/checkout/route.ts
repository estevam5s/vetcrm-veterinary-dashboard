import { NextResponse } from 'next/server'
import { stripe, admin, getUser, rateLimit, tooMany, clientIp, siteUrl, APP } from '@/lib/api/helpers'

const TRIAL_DAYS = Number(process.env.TRIAL_DAYS || 7)

export async function POST(req: Request) {
  if (!rateLimit(`checkout:${clientIp(req)}`, 20, 60_000)) return tooMany()
  const user = await getUser()
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })

  const { plan_slug, cycle = 'monthly' } = await req.json().catch(() => ({}))
  if (!plan_slug) return NextResponse.json({ error: 'plan_slug_required' }, { status: 400 })

  const db = admin()
  const { data: plan } = await db.from('plans').select('*').eq('slug', plan_slug).single()
  if (!plan || plan.billing_type === 'free') return NextResponse.json({ error: 'invalid_plan' }, { status: 400 })

  const priceId = cycle === 'yearly' ? plan.stripe_price_yearly : plan.stripe_price_monthly
  if (!priceId) return NextResponse.json({ error: 'price_not_configured' }, { status: 400 })

  const { data: sub } = await db.from('subscriptions').select('stripe_customer_id').eq('user_id', user.id).single()
  let customerId = sub?.stripe_customer_id
  if (!customerId) {
    const customer = await stripe.customers.create({ email: user.email, metadata: { user_id: user.id, app: APP } })
    customerId = customer.id
    await db.from('subscriptions').update({ stripe_customer_id: customerId }).eq('user_id', user.id)
  }

  const base = siteUrl()
  const meta = { user_id: user.id, plan_slug, cycle, app: APP }
  const session = await stripe.checkout.sessions.create({
    mode: 'subscription',
    customer: customerId,
    line_items: [{ price: priceId, quantity: 1 }],
    allow_promotion_codes: true,
    locale: 'pt-BR',
    metadata: meta,
    subscription_data: { trial_period_days: TRIAL_DAYS, metadata: meta },
    success_url: `${base}/billing?status=success&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${base}/billing?status=cancelled`,
  })
  return NextResponse.json({ url: session.url, id: session.id })
}
