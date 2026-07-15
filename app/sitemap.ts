import type { MetadataRoute } from 'next'

const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://vetcrm-saas.vercel.app'

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', '/about', '/preco', '/changelog', '/contact', '/login', '/register']
  return routes.map((r) => ({
    url: `${SITE}${r}`,
    lastModified: new Date(),
    changeFrequency: r === '' ? 'daily' : 'weekly',
    priority: r === '' ? 1 : 0.7,
  }))
}
