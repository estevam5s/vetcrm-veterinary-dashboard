import Stripe from 'stripe'
import { NextResponse } from 'next/server'
import { createClient, createAdminClient } from '@/lib/supabase/server'

export const APP = process.env.APP_NAME || 'vetcrm'
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: '2024-06-20' })
export const admin = createAdminClient

export function clientIp(req: Request) {
  const xf = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim()
  return xf || req.headers.get('x-real-ip') || '0.0.0.0'
}

// Rate limiter simples em memória (proteção básica anti-abuso por IP+rota)
const BUCKET = new Map<string, { count: number; reset: number }>()
export function rateLimit(key: string, max: number, windowMs: number) {
  const now = Date.now()
  const b = BUCKET.get(key)
  if (!b || now > b.reset) { BUCKET.set(key, { count: 1, reset: now + windowMs }); return true }
  if (b.count >= max) return false
  b.count++
  return true
}

export function tooMany() {
  return NextResponse.json({ error: 'rate_limited', message: 'Muitas requisições. Tente novamente em instantes.' }, { status: 429 })
}

export async function getUser() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  return user
}

export async function isAdmin(userId: string) {
  const { data } = await admin().from('profiles').select('role').eq('id', userId).maybeSingle()
  return (data as any)?.role === 'admin'
}

export function siteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL || 'https://vetcrm-saas.vercel.app'
}
