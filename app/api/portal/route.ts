import { NextResponse } from 'next/server'
import { stripe, admin, getUser, siteUrl } from '@/lib/api/helpers'

export async function POST() {
  const user = await getUser()
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  const { data: sub } = await admin().from('subscriptions').select('stripe_customer_id').eq('user_id', user.id).single()
  if (!sub?.stripe_customer_id) return NextResponse.json({ error: 'no_customer' }, { status: 400 })
  const session = await stripe.billingPortal.sessions.create({
    customer: sub.stripe_customer_id,
    return_url: `${siteUrl()}/billing`,
  })
  return NextResponse.json({ url: session.url })
}
