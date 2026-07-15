"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { createClient } from "@/lib/supabase/client"
import { useSubscription } from "@/hooks/use-subscription"
import { AppLayout } from "@/components/app-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check, X, Loader2, Crown, ArrowUpRight, Zap } from "lucide-react"

const USAGE_KEYS: { key: string; label: string }[] = [
  { key: "pets", label: "Pets cadastrados" },
  { key: "tutores", label: "Tutores cadastrados" },
  { key: "agendamentos_mes", label: "Agendamentos este mês" },
  { key: "ia_mes", label: "Mensagens de IA (mês)" },
]

const MATRIX = [
  { label: "Usuários", inicial: "1", starter: "3", pro: "10", enterprise: "Contrato" },
  { label: "Unidades", inicial: "1", starter: "1", pro: "1", enterprise: "Múltiplas" },
  { label: "Pets / Tutores", inicial: "25", starter: "300", pro: "2.000", enterprise: "Contrato" },
  { label: "Agendamentos/mês", inicial: "40", starter: "300", pro: "2.000", enterprise: "Ilimitado" },
  { label: "Assistente IA (msg/mês)", inicial: "20", starter: "200", pro: "1.000", enterprise: "Contrato" },
  { label: "Exportação CSV", inicial: false, starter: true, pro: true, enterprise: true },
  { label: "Perfis de acesso e auditoria", inicial: false, starter: false, pro: true, enterprise: true },
  { label: "Relatórios e templates", inicial: false, starter: false, pro: true, enterprise: true },
  { label: "Suporte prioritário", inicial: false, starter: false, pro: true, enterprise: true },
  { label: "Múltiplas unidades / SSO / API", inicial: false, starter: false, pro: false, enterprise: true },
]
const PLAN_ORDER = ["inicial", "starter", "pro", "enterprise"] as const

function Cell({ v }: { v: string | boolean }) {
  if (v === true) return <Check className="size-4 text-teal-600 mx-auto" />
  if (v === false) return <X className="size-4 text-muted-foreground/40 mx-auto" />
  return <span className="text-sm">{v}</span>
}

export default function PlanPage() {
  const supabase = createClient()
  const { plan, planSlug, status, isAdmin, currentPeriodEnd, loading } = useSubscription()
  const [usage, setUsage] = useState<Record<string, number>>({})

  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return
      const monthStart = new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString()
      const [pets, tutores, appts] = await Promise.all([
        supabase.from("vet_pets").select("id", { count: "exact", head: true }),
        supabase.from("vet_owners").select("id", { count: "exact", head: true }),
        supabase.from("vet_appointments").select("id", { count: "exact", head: true }).gte("created_at", monthStart),
      ])
      setUsage({ pets: pets.count || 0, tutores: tutores.count || 0, agendamentos_mes: appts.count || 0, ia_mes: 0 })
    })()
  }, [])

  const limits = (plan?.limits || {}) as Record<string, any>

  return (
    <AppLayout breadcrumbs={[{ label: "Meu plano" }]}>
      <main className="container mx-auto px-4 py-8 max-w-5xl space-y-8">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <h1 className="text-2xl font-bold">Meu plano</h1>
          <Button asChild className="bg-teal-600 hover:bg-teal-700"><Link href="/billing"><ArrowUpRight className="size-4 mr-2" /> Gerenciar assinatura</Link></Button>
        </div>

        {loading ? <div className="flex justify-center py-20"><Loader2 className="size-8 animate-spin text-teal-600" /></div> : (
          <>
            <Card>
              <CardHeader><CardTitle className="flex items-center gap-2"><Crown className="size-5 text-teal-600" /> Plano {plan?.name || planSlug}</CardTitle></CardHeader>
              <CardContent className="space-y-2">
                <div className="flex flex-wrap items-center gap-3">
                  <Badge variant={["active", "trialing"].includes(status) ? "default" : "secondary"}>{status}</Badge>
                  {isAdmin && <Badge className="bg-teal-600"><Zap className="size-3 mr-1" /> Admin · acesso máximo</Badge>}
                  {currentPeriodEnd && <span className="text-sm text-muted-foreground">Renova em {new Date(currentPeriodEnd).toLocaleDateString("pt-BR")}</span>}
                </div>
                <p className="text-sm text-muted-foreground">{plan?.description}</p>
              </CardContent>
            </Card>

            {/* Uso vs limites */}
            <Card>
              <CardHeader><CardTitle className="text-lg">Uso do plano</CardTitle></CardHeader>
              <CardContent className="space-y-5">
                {USAGE_KEYS.map(({ key, label }) => {
                  const limit = limits[key] ?? -1
                  const used = usage[key] ?? 0
                  const pct = limit < 0 ? 0 : Math.min(100, Math.round((used / Math.max(1, limit)) * 100))
                  return (
                    <div key={key} className="space-y-1.5">
                      <div className="flex justify-between text-sm"><span>{label}</span><span className="text-muted-foreground">{used}{limit < 0 ? " / ∞" : ` / ${limit}`}</span></div>
                      <div className="h-2.5 rounded-full bg-muted overflow-hidden">
                        <div className={`h-full transition-all ${pct >= 90 ? "bg-rose-500" : pct >= 70 ? "bg-amber-500" : "bg-teal-600"}`} style={{ width: limit < 0 ? "8%" : `${pct}%` }} />
                      </div>
                    </div>
                  )
                })}
                <p className="text-xs text-muted-foreground">Ao atingir o limite, novos cadastros são bloqueados até o upgrade — seus dados existentes nunca são apagados.</p>
              </CardContent>
            </Card>

            {/* Comparativo de recursos */}
            <Card>
              <CardHeader><CardTitle className="text-lg">Recursos por plano</CardTitle></CardHeader>
              <CardContent className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2 font-medium">Recurso</th>
                      {PLAN_ORDER.map((p) => (
                        <th key={p} className={`py-2 px-3 text-center capitalize ${p === planSlug ? "text-teal-600 font-bold" : "font-medium"}`}>{p}{p === planSlug && " ✓"}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {MATRIX.map((row) => (
                      <tr key={row.label} className="border-b last:border-0">
                        <td className="py-2.5 pr-3">{row.label}</td>
                        {PLAN_ORDER.map((p) => <td key={p} className={`py-2.5 px-3 text-center ${p === planSlug ? "bg-teal-50/60 dark:bg-teal-950/20" : ""}`}><Cell v={(row as any)[p]} /></td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </>
        )}
      </main>
    </AppLayout>
  )
}
