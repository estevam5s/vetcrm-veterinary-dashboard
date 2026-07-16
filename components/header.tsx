"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { LayoutDashboard, Menu, PawPrint, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/client"

const NAV = [
  { href: "/", label: "Início" },
  { href: "/about", label: "Sobre" },
  { href: "/preco", label: "Preços" },
  { href: "/changelog", label: "Changelog" },
  { href: "/contact", label: "Contato" },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [logged, setLogged] = useState<boolean | null>(null)

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(({ data }) => setLogged(!!data.user))
  }, [])

  // trava o scroll do body com o menu full-screen aberto
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => { document.body.style.overflow = "" }
  }, [open])

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-3">
          <img src="/brand-logo.png" alt="VetCRM" style={{ height: "var(--logo-site, 2.5rem)", width: "var(--logo-site, 2.5rem)" }} className="rounded-lg object-contain" />
          <div className="leading-tight"><span className="block text-lg font-bold">VetCRM</span><span className="block text-xs text-muted-foreground">Gestão veterinária</span></div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV.map((item) => <Link key={item.href} href={item.href} className="text-sm font-medium transition-colors hover:text-teal-600">{item.label}</Link>)}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {logged ? (
            <Button asChild className="bg-teal-600 hover:bg-teal-700"><Link href="/dashboard"><LayoutDashboard className="size-4 mr-1" /> Ir para o painel</Link></Button>
          ) : (
            <>
              <Button variant="outline" asChild><Link href="/login">Entrar</Link></Button>
              <Button asChild className="bg-teal-600 hover:bg-teal-700"><Link href="/register">Criar conta grátis</Link></Button>
            </>
          )}
        </div>

        <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setOpen(!open)}>{open ? <X className="size-5" /> : <Menu className="size-5" />}<span className="sr-only">Menu</span></Button>
      </div>

      {/* menu mobile FULL-SCREEN (ocupa a tela toda) */}
      {open && (
        <div className="fixed inset-0 z-50 flex min-h-dvh w-full flex-col bg-background px-6 py-4 md:hidden">
          <div className="flex items-center justify-between">
            <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-3">
              <img src="/brand-logo.png" alt="VetCRM" style={{ height: "var(--logo-site, 2.5rem)", width: "var(--logo-site, 2.5rem)" }} className="rounded-lg object-contain" />
              <span className="text-lg font-bold">VetCRM</span>
            </Link>
            <Button variant="ghost" size="icon" className="size-12" onClick={() => setOpen(false)} aria-label="Fechar menu"><X className="size-8" strokeWidth={2.5} /></Button>
          </div>
          <div className="flex flex-1 flex-col justify-between pb-8 pt-14">
            <nav className="flex flex-col gap-8">
              {NAV.map((item) => <Link key={item.href} href={item.href} className="text-4xl font-semibold leading-none transition-opacity hover:opacity-70" onClick={() => setOpen(false)}>{item.label}</Link>)}
            </nav>
            <div className="flex flex-col gap-3">
              {logged ? (
                <Button asChild size="lg" className="h-16 rounded-2xl bg-teal-600 text-xl hover:bg-teal-700"><Link href="/dashboard" onClick={() => setOpen(false)}>Ir para o painel</Link></Button>
              ) : (
                <>
                  <Button variant="outline" asChild size="lg" className="h-14 rounded-2xl text-lg"><Link href="/login" onClick={() => setOpen(false)}>Entrar</Link></Button>
                  <Button asChild size="lg" className="h-16 rounded-2xl bg-teal-600 text-xl hover:bg-teal-700"><Link href="/register" onClick={() => setOpen(false)}>Criar conta grátis</Link></Button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
