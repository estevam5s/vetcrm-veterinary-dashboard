"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { useSubscription } from "@/hooks/use-subscription"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Star, Loader2, Stethoscope } from "lucide-react"

const fmt = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })

export default function OnboardingPage() {
  const router = useRouter()
  const supabase = createClient()
  const { plans, checkout, fullName, loading } = useSubscription()
  const [cycle, setCycle] = useState<"monthly" | "yearly">("monthly")
  const [busy, setBusy] = useState<string | null>(null)

  useEffect(() => {
    (async () => { const { data: { user } } = await supabase.auth.getUser(); if (user) await supabase.from("profiles").update({ onboarded: true }).eq("id", user.id) })()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 to-background">
      <div className="container mx-auto px-4 py-12 max-w-5xl">
        <div className="text-center space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 font-bold text-lg"><Stethoscope className="size-5 text-teal-600" /> VetCRM</div>
          <h1 className="text-3xl font-bold">Bem-vindo{fullName ? `, ${fullName.split(" ")[0]}` : ""}! 🐾</h1>
          <p className="text-muted-foreground">Sua conta gratuita já está ativa. Escolha um plano para liberar todos os recursos — ou comece no plano grátis.</p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <span className={cycle === "monthly" ? "font-semibold" : "text-muted-foreground"}>Mensal</span>
            <button onClick={() => setCycle(cycle === "monthly" ? "yearly" : "monthly")} className="relative w-14 h-7 rounded-full bg-teal-600/20"><span className={`absolute top-1 left-1 size-5 rounded-full bg-teal-600 transition-transform ${cycle === "yearly" ? "translate-x-7" : ""}`} /></button>
            <span className={cycle === "yearly" ? "font-semibold" : "text-muted-foreground"}>Anual <Badge variant="secondary" className="ml-1">2 meses grátis</Badge></span>
          </div>
        </div>

        {loading ? <div className="flex justify-center py-20"><Loader2 className="size-8 animate-spin text-teal-600" /></div> : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
            {plans.map((p) => {
              const price = p.billing_type === "free" ? 0 : cycle === "yearly" ? p.yearly_price : p.monthly_price
              return (
                <Card key={p.slug} className={`relative flex flex-col ${p.highlight ? "border-teal-600 border-2 shadow-lg" : ""}`}>
                  {p.highlight && <div className="absolute -top-3 left-1/2 -translate-x-1/2"><Badge className="bg-teal-600"><Star className="size-3 mr-1" /> Mais popular</Badge></div>}
                  <CardContent className="pt-6 flex flex-col flex-1">
                    <div className="font-semibold text-lg">{p.name}</div>
                    <div className="py-2"><span className="text-3xl font-bold">{p.billing_type === "free" ? "Grátis" : fmt(price)}</span>{p.billing_type !== "free" && <span className="text-muted-foreground text-sm">/{cycle === "yearly" ? "ano" : "mês"}</span>}</div>
                    <ul className="space-y-2 text-sm flex-1 mt-2">{(p.features || []).slice(0, 5).map((f, i) => <li key={i} className="flex items-start gap-2"><Check className="size-4 text-teal-600 shrink-0 mt-0.5" /><span>{f}</span></li>)}</ul>
                    <div className="pt-4">
                      {p.billing_type === "free"
                        ? <Button variant="outline" className="w-full" onClick={() => router.push("/dashboard")}>Continuar grátis</Button>
                        : <Button className="w-full bg-teal-600 hover:bg-teal-700" disabled={busy === p.slug} onClick={async () => { setBusy(p.slug); try { await checkout(p.slug, cycle) } finally { setBusy(null) } }}>
                            {busy === p.slug ? <Loader2 className="size-4 animate-spin" /> : (p.cta || "Assinar")}
                          </Button>}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}
        <p className="text-center mt-8"><button onClick={() => router.push("/dashboard")} className="text-sm text-muted-foreground hover:text-foreground">Pular por agora →</button></p>
      </div>
    </div>
  )
}
