"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Stethoscope, ArrowLeft, LayoutDashboard, CreditCard, LifeBuoy, User, LogOut } from "lucide-react"

const NAV = [
  { href: "/dashboard", label: "Painel", icon: LayoutDashboard },
  { href: "/plan", label: "Plano", icon: CreditCard },
  { href: "/support", label: "Suporte", icon: LifeBuoy },
  { href: "/account", label: "Conta", icon: User },
]

export default function PanelHeader({ active }: { active?: string }) {
  const router = useRouter()
  async function signOut() {
    await createClient().auth.signOut()
    router.push("/login"); router.refresh()
  }
  return (
    <header className="sticky top-0 z-30 border-b bg-background/80 backdrop-blur">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <Link href="/dashboard" className="flex items-center gap-2 font-bold"><Stethoscope className="size-5 text-teal-600" /> VetCRM</Link>
        <nav className="hidden md:flex items-center gap-1">
          {NAV.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href} className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium ${active === href ? "bg-teal-600 text-white" : "text-muted-foreground hover:bg-accent"}`}>
              <Icon className="size-4" /> {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/"><Button variant="ghost" size="sm"><ArrowLeft className="size-4 mr-1" /> Site</Button></Link>
          <Button variant="outline" size="sm" onClick={signOut}><LogOut className="size-4" /></Button>
        </div>
      </div>
      <nav className="md:hidden flex items-center gap-1 px-3 pb-2 overflow-x-auto">
        {NAV.map(({ href, label }) => (
          <Link key={href} href={href} className={`px-3 py-1.5 rounded-md text-sm whitespace-nowrap ${active === href ? "bg-teal-600 text-white" : "text-muted-foreground"}`}>{label}</Link>
        ))}
      </nav>
    </header>
  )
}
