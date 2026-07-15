"use client"

import { useState } from "react"
import { useSubscription } from "@/hooks/use-subscription"
import PanelHeader from "@/components/panel-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check, Star, Loader2, ExternalLink, ShieldCheck } from "lucide-react"

const fmt = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })

export default function BillingPage() {
  const { plans, planSlug, status, isAdmin, cancelAtPeriodEnd, pendingPlanSlug, pendingEffectiveAt, checkout, openPortal, manage, loading } = useSubscription()
  const [cycle, setCycle] = useState<"monthly" | "yearly">("monthly")
  const [busy, setBusy] = useState<string | null>(null)
  const [msg, setMsg] = useState("")

  const current = plans.find((p) => p.slug === planSlug)
  const isPaid = current && current.billing_type !== "free"

  async function act(fn: () => Promise<any>, key: string) {
    setBusy(key); setMsg("")
    try { const r = await fn(); setMsg(r?.message || "Feito.") } catch (e: any) { setMsg(e.message) } finally { setBusy(null) }
  }

  return (
    <div className="min-h-screen bg-muted/20">
      <PanelHeader active="/billing" />
      <main className="container mx-auto px-4 py-8 max-w-5xl space-y-8">
        <h1 className="text-2xl font-bold">Plano e assinatura</h1>
        {loading ? <div className="flex justify-center py-20"><Loader2 className="size-8 animate-spin text-teal-600" /></div> : (
          <>
            <Card>
              <CardHeader><CardTitle className="text-lg">Sua assinatura</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-2xl font-bold">{current?.name || planSlug}</span>
                  <Badge variant={["active", "trialing"].includes(status) ? "default" : "secondary"}>{status}</Badge>
                  {isAdmin && <Badge className="bg-teal-600"><ShieldCheck className="size-3 mr-1" /> Admin · acesso máximo</Badge>}
                  {cancelAtPeriodEnd && <Badge variant="destructive">Cancelamento agendado</Badge>}
                </div>
                {pendingPlanSlug && <p className="text-sm text-muted-foreground">Mudança para <strong className="capitalize">{pendingPlanSlug}</strong> agendada{pendingEffectiveAt ? ` para ${new Date(pendingEffectiveAt).toLocaleDateString("pt-BR")}` : ""}.</p>}
                {msg && <p className="text-sm text-teal-700">{msg}</p>}
                {!isAdmin && isPaid && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    <Button variant="outline" onClick={openPortal}><ExternalLink className="size-4 mr-2" /> Gerenciar pagamento</Button>
                    {cancelAtPeriodEnd
                      ? <Button variant="secondary" disabled={busy === "r"} onClick={() => act(() => manage("reactivate"), "r")}>Reativar</Button>
                      : <Button variant="ghost" className="text-destructive" disabled={busy === "c"} onClick={() => act(() => manage("cancel", { reason: "user_request" }), "c")}>Cancelar assinatura</Button>}
                  </div>
                )}
              </CardContent>
            </Card>

            <div className="flex items-center justify-center gap-3">
              <span className={cycle === "monthly" ? "font-semibold" : "text-muted-foreground"}>Mensal</span>
              <button onClick={() => setCycle(cycle === "monthly" ? "yearly" : "monthly")} className="relative w-14 h-7 rounded-full bg-teal-600/20">
                <span className={`absolute top-1 left-1 size-5 rounded-full bg-teal-600 transition-transform ${cycle === "yearly" ? "translate-x-7" : ""}`} />
              </button>
              <span className={cycle === "yearly" ? "font-semibold" : "text-muted-foreground"}>Anual <Badge variant="secondary" className="ml-1">2 meses grátis</Badge></span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
              {plans.map((p) => {
                const price = p.billing_type === "free" ? 0 : cycle === "yearly" ? p.yearly_price : p.monthly_price
                const isCurrent = p.slug === planSlug
                return (
                  <Card key={p.slug} className={`relative flex flex-col ${p.highlight ? "border-teal-600 border-2 shadow-lg" : ""}`}>
                    {p.highlight && <div className="absolute -top-3 left-1/2 -translate-x-1/2"><Badge className="bg-teal-600"><Star className="size-3 mr-1" /> Mais popular</Badge></div>}
                    <CardHeader>
                      <CardTitle>{p.name}</CardTitle>
                      <p className="text-sm text-muted-foreground min-h-[40px]">{p.description}</p>
                      <div className="pt-2"><span className="text-3xl font-bold">{p.billing_type === "free" ? "Grátis" : fmt(price)}</span>{p.billing_type !== "free" && <span className="text-muted-foreground text-sm">/{cycle === "yearly" ? "ano" : "mês"}</span>}</div>
                    </CardHeader>
                    <CardContent className="flex flex-col flex-1">
                      <ul className="space-y-2 text-sm flex-1">{(p.features || []).slice(0, 6).map((f, i) => <li key={i} className="flex items-start gap-2"><Check className="size-4 text-teal-600 shrink-0 mt-0.5" /><span>{f}</span></li>)}</ul>
                      <div className="pt-4">
                        {isCurrent ? <Button variant="outline" className="w-full" disabled>Plano atual</Button>
                          : p.billing_type === "free" ? <Button variant="outline" className="w-full" disabled>Plano grátis</Button>
                          : isAdmin ? <Button variant="outline" className="w-full" disabled>Incluído (admin)</Button>
                          : <Button className="w-full bg-teal-600 hover:bg-teal-700" disabled={busy === p.slug}
                              onClick={() => act(async () => { if (isPaid) return manage("change", { plan_slug: p.slug, cycle }); await checkout(p.slug, cycle); return {} }, p.slug)}>
                              {busy === p.slug ? <Loader2 className="size-4 animate-spin" /> : (p.cta || "Assinar")}
                            </Button>}
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
            <p className="text-xs text-muted-foreground text-center">Pagamento seguro via Stripe · 7 dias de teste nos planos pagos · reembolso em até 7 dias · cancele quando quiser.</p>
          </>
        )}
      </main>
    </div>
  )
}
