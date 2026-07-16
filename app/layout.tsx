import React from "react"
import { getBrandSettings } from "@/lib/brand-settings"
import ChatWidgetMount from "@/components/ChatWidgetMount";
import { CookieConsent } from "@/components/cookie-consent";
import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://vetcrm-saas.vercel.app'
const DESC = 'SaaS de gestão veterinária: pets, tutores, agenda, prontuários e assistente de IA. Comece grátis, sem cartão de crédito.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: 'VetCRM — Gestão completa para clínicas veterinárias', template: '%s · VetCRM' },
  description: DESC,
  keywords: ['gestão veterinária', 'software clínica veterinária', 'prontuário veterinário', 'agenda pet', 'CRM veterinário', 'VetCRM'],
  applicationName: 'VetCRM',
  generator: 'Next.js',
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  icons: { icon: "/brand-logo.png", shortcut: "/brand-logo.png", apple: "/brand-logo.png" },
  openGraph: {
    type: 'website',
    siteName: 'VetCRM',
    locale: 'pt_BR',
    url: SITE,
    title: 'VetCRM — Gestão completa para clínicas veterinárias',
    description: DESC,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'VetCRM — gestão veterinária' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VetCRM — Gestão completa para clínicas veterinárias',
    description: DESC,
    images: ['/og-image.png'],
  },
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const brand = await getBrandSettings()
  const brandVars = `:root{--logo-site:${brand.logo_site_px}px;--logo-login:${brand.logo_login_px}px;--logo-dashboard:${brand.logo_dashboard_px}px;--logo-admin:${brand.logo_admin_px}px;}`
  return (
    <html lang="pt-BR">
      <body className={`font-sans antialiased`}>
        <style dangerouslySetInnerHTML={{ __html: brandVars }} />
        {children}
        <Analytics />
        {/* Pixel de visitas (módulo Visitantes / Globo do admin) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var i=new Image();i.src="/api/track?p=vetcrm&path="+encodeURIComponent(location.pathname)+(document.referrer?"&src="+encodeURIComponent(document.referrer):"");}catch(e){}})();`,
          }}
        />
      <ChatWidgetMount appName="VetCRM" accent="#16a34a" />
        <CookieConsent /></body>
    </html>
  )
}
