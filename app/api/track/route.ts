import { admin, clientIp } from '@/lib/api/helpers'

const PIXEL = Buffer.from('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', 'base64')

function ua(s = '') {
  const device = /mobile|android|iphone|ipad/i.test(s) ? 'mobile' : 'desktop'
  let browser = 'other'
  if (/edg/i.test(s)) browser = 'Edge'
  else if (/chrome/i.test(s)) browser = 'Chrome'
  else if (/firefox/i.test(s)) browser = 'Firefox'
  else if (/safari/i.test(s)) browser = 'Safari'
  let os = 'other'
  if (/windows/i.test(s)) os = 'Windows'
  else if (/mac/i.test(s)) os = 'macOS'
  else if (/android/i.test(s)) os = 'Android'
  else if (/iphone|ipad|ios/i.test(s)) os = 'iOS'
  else if (/linux/i.test(s)) os = 'Linux'
  return { device, browser, os }
}

export async function GET(req: Request) {
  try {
    const url = new URL(req.url)
    const { device, browser, os } = ua(req.headers.get('user-agent') || '')
    await admin().from('visitor_events').insert({
      product: url.searchParams.get('p') || 'vetcrm',
      path: url.searchParams.get('path') || '/',
      source: url.searchParams.get('src') || null,
      ip: clientIp(req), device, browser, os,
      country: req.headers.get('x-vercel-ip-country'),
      country_code: req.headers.get('x-vercel-ip-country'),
      city: req.headers.get('x-vercel-ip-city'),
      lat: Number(req.headers.get('x-vercel-ip-latitude')) || null,
      lng: Number(req.headers.get('x-vercel-ip-longitude')) || null,
      referer: req.headers.get('referer'),
    })
  } catch { /* nunca quebra a página */ }
  return new Response(PIXEL, { headers: { 'Content-Type': 'image/gif', 'Cache-Control': 'no-store' } })
}
