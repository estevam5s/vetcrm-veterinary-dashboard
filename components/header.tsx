"use client"

import { useState } from "react"
import Link from "next/link"
import { CalendarCheck, LayoutDashboard, Menu, PawPrint, X } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { href: "#recursos", label: "Recursos" },
    { href: "#fluxo", label: "Fluxo" },
    { href: "#planos", label: "Planos" },
    { href: "/contact", label: "Contato" },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <PawPrint className="size-5" />
          </div>
          <div className="leading-tight">
            <span className="block text-lg font-bold">VetCRM</span>
            <span className="block text-xs text-muted-foreground">Gestao veterinaria</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium transition-colors hover:text-primary">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button variant="outline" asChild>
            <Link href="/appointments">
              <CalendarCheck className="size-4" />
              Agenda
            </Link>
          </Button>
          <Button asChild>
            <Link href="/dashboard">
              <LayoutDashboard className="size-4" />
              Acessar painel
            </Link>
          </Button>
        </div>

        <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          <span className="sr-only">Abrir menu</span>
        </Button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t bg-background px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium transition-colors hover:text-primary"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Button asChild>
              <Link href="/dashboard" onClick={() => setMobileMenuOpen(false)}>
                <LayoutDashboard className="size-4" />
                Acessar painel
              </Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}
