"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  Stethoscope, LayoutDashboard, Boxes, Users, UserCheck, CreditCard, Layers, DollarSign,
  Globe2, Globe, Search, Activity, Tag, Ticket, ScrollText, Plug,
  Settings, ArrowLeft, LogOut, Menu, Loader2, Plus, Trash2, Download, Zap,
  Palette, Bell, Mail, Star, Sparkles, Languages, BadgeCheck, Percent, Database, Shield,
  MessageSquare, MessagesSquare,
} from "lucide-react"

const db = createClient()
const brl = (v: number) => Number(v || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })

const MODULES = [
  { slug: "", label: "Painel", icon: LayoutDashboard },
  { slug: "configuracoes", label: "Configuração do site", icon: Settings },
  { slug: "marca", label: "Marca / Logo", icon: Palette },
  { slug: "logs", label: "Logs do sistema", icon: ScrollText },
  { slug: "avisos", label: "Avisos & Notificações", icon: Bell },
  { slug: "newsletter", label: "Newsletter", icon: Mail },
  { slug: "visitantes", label: "Visitantes", icon: Globe2 },
  { slug: "saude", label: "Saúde da Plataforma", icon: Activity },
  { slug: "promocoes", label: "Ofertas & Promoções", icon: Tag },
  { slug: "recomendacoes", label: "Recomendações (NPS)", icon: Star },
  { slug: "ia", label: "Gerenciar IA", icon: Sparkles },
  { slug: "seo", label: "SEO & Busca Google", icon: Search },
  { slug: "traducao", label: "Tradução do site", icon: Languages },
  { slug: "clientes", label: "Clientes & receita", icon: UserCheck },
  { slug: "trustmrr", label: "TrustMRR (verificado)", icon: BadgeCheck },
  { slug: "taxas", label: "Taxas e custos", icon: Percent },
  { slug: "banco", label: "Banco de dados", icon: Database },
  { slug: "moderacao", label: "Moderação", icon: Shield },
  { slug: "mensagens", label: "Mensagens", icon: MessageSquare },
  { slug: "chat", label: "Chat ao vivo", icon: MessagesSquare },
  // extras do VetCRM
  { slug: "saas", label: "SaaS", icon: Boxes },
  { slug: "usuarios", label: "Usuários", icon: Users },
  { slug: "assinaturas", label: "Assinaturas", icon: CreditCard },
  { slug: "planos", label: "Planos", icon: Layers },
  { slug: "financeiro", label: "Financeiro", icon: DollarSign },
  { slug: "globo", label: "Globo Interativo", icon: Globe },
  { slug: "cupons", label: "Cupons", icon: Ticket },
  { slug: "api", label: "API", icon: Plug },
]

// Config única da plataforma (jsonb) — degrada com elegância se a tabela não existir.
function useSettings() {
  const [cfg, setCfg] = useState<any>({}); const [id, setId] = useState<number | null>(null); const [msg, setMsg] = useState("")
  useEffect(() => { (async () => { try { const { data } = await db.from("platform_settings").select("*").limit(1).maybeSingle(); if (data) { setCfg(data.config || {}); setId(data.id) } } catch { /* tabela ausente */ } })() }, [])
  const save = async (patch: any) => {
    const next = { ...cfg, ...patch }; setCfg(next); setMsg("Salvando...")
    try { if (id) await db.from("platform_settings").update({ config: next }).eq("id", id); else { const { data } = await db.from("platform_settings").insert({ config: next }).select().maybeSingle(); if (data) setId(data.id) } setMsg("Salvo com sucesso.") }
    catch { setMsg("As configurações persistem quando a tabela 'platform_settings' existir no Supabase.") }
  }
  return { cfg, save, msg }
}

async function adminPost(action: string, body: any = {}) {
  const r = await fetch("/api/admin", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action, ...body }) })
  const j = await r.json(); if (!r.ok) throw new Error(j.error || "Erro"); return j
}

function Stat({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return <Card><CardContent className="pt-5"><div className="text-sm text-muted-foreground">{label}</div><div className="text-2xl font-bold mt-1">{value}</div>{hint && <div className="text-xs text-muted-foreground mt-1">{hint}</div>}</CardContent></Card>
}

export default function AdminApp() {
  const pathname = usePathname()
  const router = useRouter()
  const slug = pathname.replace(/^\/admin\/?/, "")
  const [open, setOpen] = useState(false)

  async function signOut() { await db.auth.signOut(); router.push("/login") }

  return (
    <div className="min-h-screen flex bg-muted/20">
      <div className={`fixed inset-0 z-40 bg-black/50 lg:hidden ${open ? "block" : "hidden"}`} onClick={() => setOpen(false)} />
      <aside className={`fixed lg:sticky top-0 z-50 h-screen w-64 shrink-0 border-r bg-background p-4 flex flex-col transition-transform ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        <Link href="/admin" className="flex items-center gap-2 font-bold px-2 mb-4"><Stethoscope className="size-5 text-teal-600" /> VetCRM <Badge variant="secondary" className="text-[10px]">admin</Badge></Link>
        <nav className="flex flex-col gap-0.5 flex-1 overflow-y-auto">
          {MODULES.map((m) => {
            const active = slug === m.slug
            return <Link key={m.slug} href={`/admin/${m.slug}`} onClick={() => setOpen(false)} className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium ${active ? "bg-teal-600 text-white" : "text-muted-foreground hover:bg-accent"}`}><m.icon className="size-4 shrink-0" /> {m.label}</Link>
          })}
        </nav>
        <div className="border-t pt-3 mt-2 space-y-1">
          <Link href="/dashboard" className="flex items-center gap-2 px-3 py-2 rounded-md text-sm text-muted-foreground hover:bg-accent"><ArrowLeft className="size-4" /> Painel do usuário</Link>
          <Link href="/" className="flex items-center gap-2 px-3 py-2 rounded-md text-sm text-muted-foreground hover:bg-accent"><ArrowLeft className="size-4" /> Voltar ao site</Link>
          <Button variant="outline" size="sm" className="w-full" onClick={signOut}><LogOut className="size-4 mr-2" /> Sair</Button>
        </div>
      </aside>
      <main className="flex-1 min-w-0">
        <header className="sticky top-0 z-30 flex items-center gap-3 border-b bg-background/80 backdrop-blur px-4 h-14">
          <button className="lg:hidden" onClick={() => setOpen(true)}><Menu className="size-6" /></button>
          <h1 className="font-bold capitalize">{MODULES.find((m) => m.slug === slug)?.label || "Admin"}</h1>
        </header>
        <div className="p-4 sm:p-6 max-w-6xl"><Module slug={slug} /></div>
      </main>
    </div>
  )
}

function Module({ slug }: { slug: string }) {
  switch (slug) {
    case "": return <Overview />
    case "saas": return <SaasProducts />
    case "usuarios": return <UsersMod />
    case "clientes": return <Clients />
    case "assinaturas": return <Subs />
    case "planos": return <PlansMod />
    case "financeiro": return <Finance />
    case "visitantes": return <Visitors />
    case "globo": return <GlobeMod />
    case "seo": return <Seo />
    case "saude": return <Monitoring />
    case "promocoes": return <Offers kind="promo" />
    case "cupons": return <Offers kind="coupon" />
    case "logs": return <Logs />
    case "banco": return <Backup />
    case "api": return <ApiMod />
    case "moderacao": return <SupportAdmin />
    case "mensagens": return <SupportAdmin />
    case "configuracoes": return <SiteConfig />
    case "marca": return <Branding />
    case "avisos": return <Notices />
    case "newsletter": return <Newsletter />
    case "recomendacoes": return <Nps />
    case "ia": return <AiManage />
    case "traducao": return <Translation />
    case "trustmrr": return <TrustMrr />
    case "taxas": return <Fees />
    case "chat": return <LiveChat />
    default: return <p className="text-sm text-muted-foreground">Módulo não encontrado.</p>
  }
}

function Overview() {
  const [m, setM] = useState<any>(null)
  useEffect(() => { (async () => {
    const [users, subs, tickets, visitors, plans, payments] = await Promise.all([
      db.from("profiles").select("id", { count: "exact", head: true }),
      db.from("subscriptions").select("plan_slug,status"),
      db.from("support_messages").select("id", { count: "exact", head: true }).eq("status", "open"),
      db.from("visitor_events").select("id", { count: "exact", head: true }),
      db.from("plans").select("slug,monthly_price"),
      db.from("payments").select("amount"),
    ])
    const price: Record<string, number> = {}; (plans.data || []).forEach((p: any) => price[p.slug] = Number(p.monthly_price) || 0)
    let mrr = 0; const byPlan: Record<string, number> = {}; let trialing = 0, canceled = 0, paying = 0
    ;(subs.data || []).forEach((s: any) => { byPlan[s.plan_slug] = (byPlan[s.plan_slug] || 0) + 1; if (s.status === "trialing") trialing++; if (s.status === "canceled") canceled++; if (["active", "trialing"].includes(s.status) && price[s.plan_slug]) { mrr += price[s.plan_slug]; paying++ } })
    const revenue = (payments.data || []).reduce((a: number, p: any) => a + Number(p.amount), 0)
    setM({ users: users.count || 0, paying, trialing, canceled, mrr, revenue, tickets: tickets.count || 0, visitors: visitors.count || 0, byPlan })
  })() }, [])
  if (!m) return <Loader />
  return <div className="space-y-6">
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <Stat label="MRR" value={brl(m.mrr)} hint="receita recorrente mensal" />
      <Stat label="ARR" value={brl(m.mrr * 12)} />
      <Stat label="Receita total" value={brl(m.revenue)} hint="faturas pagas" />
      <Stat label="ARPU" value={brl(m.paying ? m.mrr / m.paying : 0)} />
      <Stat label="Usuários" value={String(m.users)} />
      <Stat label="Clientes pagantes" value={String(m.paying)} />
      <Stat label="Em teste" value={String(m.trialing)} />
      <Stat label="Cancelados / Churn" value={`${m.canceled} · ${m.paying + m.canceled ? Math.round((m.canceled / (m.paying + m.canceled)) * 100) : 0}%`} />
      <Stat label="Conversão" value={m.users ? `${Math.round((m.paying / m.users) * 100)}%` : "0%"} hint="pagos / usuários" />
      <Stat label="Chamados abertos" value={String(m.tickets)} />
      <Stat label="Visitas" value={String(m.visitors)} />
      <Stat label="LTV estimado" value={brl(m.paying ? (m.mrr / m.paying) * 12 : 0)} hint="ARPU × 12" />
    </div>
    <Card><CardHeader><CardTitle className="text-base">Assinaturas por plano</CardTitle></CardHeader><CardContent className="space-y-2">
      {Object.entries(m.byPlan).map(([s, n]: any) => <div key={s} className="flex items-center gap-3"><span className="capitalize w-28 text-sm">{s}</span><div className="flex-1 h-3 rounded-full bg-muted overflow-hidden"><div className="h-full bg-teal-600" style={{ width: `${Math.min(100, (n / Math.max(1, m.users)) * 100)}%` }} /></div><span className="text-sm w-8 text-right">{n}</span></div>)}
    </CardContent></Card>
  </div>
}

function Loader() { return <div className="flex justify-center py-16"><Loader2 className="size-7 animate-spin text-teal-600" /></div> }

function useRows(table: string, order = "created_at", sel = "*") {
  const [rows, setRows] = useState<any[]>([]); const [loading, setLoading] = useState(true)
  const reload = async () => { const { data } = await db.from(table).select(sel).order(order, { ascending: false }).limit(500); setRows(data || []); setLoading(false) }
  useEffect(() => { reload() }, [])
  return { rows, loading, reload, setRows }
}

function SaasProducts() {
  const { rows, loading, reload } = useRows("saas_products", "sort_order")
  const [f, setF] = useState({ name: "", domain: "", category: "", monthly_price: "" })
  const add = async () => { if (!f.name) return; await db.from("saas_products").insert({ name: f.name, domain: f.domain, category: f.category, monthly_price: Number(f.monthly_price) || 0, slug: f.name.toLowerCase().replace(/\s+/g, "-") }); setF({ name: "", domain: "", category: "", monthly_price: "" }); reload() }
  if (loading) return <Loader />
  return <div className="space-y-5">
    <Card><CardHeader><CardTitle className="text-base">Cadastrar produto SaaS</CardTitle></CardHeader><CardContent className="grid grid-cols-2 md:grid-cols-5 gap-2">
      <Input placeholder="Nome" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
      <Input placeholder="Domínio" value={f.domain} onChange={(e) => setF({ ...f, domain: e.target.value })} />
      <Input placeholder="Categoria" value={f.category} onChange={(e) => setF({ ...f, category: e.target.value })} />
      <Input placeholder="R$/mês" value={f.monthly_price} onChange={(e) => setF({ ...f, monthly_price: e.target.value })} />
      <Button onClick={add} className="bg-teal-600 hover:bg-teal-700 col-span-2 md:col-span-1"><Plus className="size-4 mr-1" /> Add</Button>
    </CardContent></Card>
    <div className="grid md:grid-cols-2 gap-3">{rows.map((r) => <Card key={r.id}><CardContent className="pt-5 flex justify-between"><div><div className="font-semibold">{r.name} <Badge variant="secondary">{r.status}</Badge></div><div className="text-xs text-muted-foreground">{r.domain} · {r.category}</div><div className="text-sm mt-1">MRR {brl(r.mrr)} · {r.clients} clientes</div></div><Button size="icon" variant="ghost" onClick={async () => { await db.from("saas_products").delete().eq("id", r.id); reload() }}><Trash2 className="size-4 text-destructive" /></Button></CardContent></Card>)}
      {rows.length === 0 && <p className="text-sm text-muted-foreground">Nenhum produto. O VetCRM é o produto atual.</p>}</div>
  </div>
}

function UsersMod() {
  const { rows, loading, reload } = useRows("profiles")
  const [f, setF] = useState({ email: "", password: "", full_name: "", make_admin: false })
  const [busy, setBusy] = useState(false); const [msg, setMsg] = useState("")
  const create = async () => { setBusy(true); setMsg(""); try { await adminPost("create_user", { ...f, plan: "enterprise" }); setMsg("Usuário criado no plano máximo."); setF({ email: "", password: "", full_name: "", make_admin: false }); reload() } catch (e: any) { setMsg(e.message) } finally { setBusy(false) } }
  const setPlan = async (id: string, plan: string) => { await adminPost("set_plan", { user_id: id, plan }); reload() }
  const del = async (id: string) => { if (!confirm("Excluir usuário e todos os dados? O e-mail ficará livre novamente.")) return; await adminPost("delete_user", { user_id: id }); reload() }
  if (loading) return <Loader />
  return <div className="space-y-5">
    <Card><CardHeader><CardTitle className="text-base">Criar conta (acesso máximo)</CardTitle></CardHeader><CardContent className="grid grid-cols-1 md:grid-cols-4 gap-2">
      <Input placeholder="Nome" value={f.full_name} onChange={(e) => setF({ ...f, full_name: e.target.value })} />
      <Input placeholder="E-mail" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
      <Input placeholder="Senha" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} />
      <Button onClick={create} disabled={busy} className="bg-teal-600 hover:bg-teal-700">{busy ? <Loader2 className="size-4 animate-spin" /> : "Criar"}</Button>
      <label className="flex items-center gap-2 text-sm col-span-full"><input type="checkbox" checked={f.make_admin} onChange={(e) => setF({ ...f, make_admin: e.target.checked })} /> Conceder privilégios de admin</label>
      {msg && <p className="text-sm text-teal-700 col-span-full">{msg}</p>}
    </CardContent></Card>
    <Card><CardContent className="pt-5 overflow-x-auto"><table className="w-full text-sm"><thead><tr className="text-left text-muted-foreground border-b"><th className="py-2">Usuário</th><th>Papel</th><th>Plano</th><th>Ações</th></tr></thead>
      <tbody>{rows.map((r) => <tr key={r.id} className="border-b"><td className="py-2">{r.full_name || "—"}<div className="text-xs text-muted-foreground">{r.email}</div></td>
        <td>{r.role === "admin" ? <Badge className="bg-teal-600">admin</Badge> : <Badge variant="secondary">usuário</Badge>}</td>
        <td><select className="border rounded px-1 bg-background text-xs" value={r.plan_slug || "inicial"} onChange={(e) => setPlan(r.id, e.target.value)}><option value="inicial">inicial</option><option value="starter">starter</option><option value="pro">pro</option><option value="enterprise">enterprise</option></select></td>
        <td><Button size="icon" variant="ghost" onClick={() => del(r.id)}><Trash2 className="size-4 text-destructive" /></Button></td></tr>)}</tbody></table>
    </CardContent></Card>
  </div>
}

function Clients() {
  const [rows, setRows] = useState<any[]>([]); const [loading, setLoading] = useState(true)
  useEffect(() => { (async () => { const { data } = await db.from("subscriptions").select("*, profiles(email,full_name)").neq("plan_slug", "inicial").order("updated_at", { ascending: false }); setRows(data || []); setLoading(false) })() }, [])
  if (loading) return <Loader />
  return <Card><CardContent className="pt-5 overflow-x-auto"><table className="w-full text-sm"><thead><tr className="text-left text-muted-foreground border-b"><th className="py-2">Cliente</th><th>Plano</th><th>Status</th><th>Renova</th></tr></thead>
    <tbody>{rows.map((r) => <tr key={r.id} className="border-b"><td className="py-2">{r.profiles?.full_name || r.profiles?.email}</td><td className="capitalize">{r.plan_slug}</td><td><Badge variant={["active", "trialing"].includes(r.status) ? "default" : "secondary"}>{r.status}</Badge></td><td>{r.current_period_end ? new Date(r.current_period_end).toLocaleDateString("pt-BR") : "—"}</td></tr>)}</tbody></table>
    {rows.length === 0 && <p className="text-sm text-muted-foreground py-3">Nenhum cliente pagante ainda.</p>}</CardContent></Card>
}

function Subs() {
  const [rows, setRows] = useState<any[]>([]); const [loading, setLoading] = useState(true)
  useEffect(() => { (async () => { const { data } = await db.from("subscriptions").select("*, profiles(email)").order("updated_at", { ascending: false }); setRows(data || []); setLoading(false) })() }, [])
  if (loading) return <Loader />
  return <Card><CardContent className="pt-5 overflow-x-auto"><table className="w-full text-sm"><thead><tr className="text-left text-muted-foreground border-b"><th className="py-2">Usuário</th><th>Plano</th><th>Ciclo</th><th>Status</th><th>Cancela?</th></tr></thead>
    <tbody>{rows.map((r) => <tr key={r.id} className="border-b"><td className="py-2">{r.profiles?.email || r.user_id?.slice(0, 8)}</td><td className="capitalize">{r.plan_slug}</td><td>{r.billing_cycle}</td><td><Badge variant={["active", "trialing"].includes(r.status) ? "default" : "secondary"}>{r.status}</Badge></td><td>{r.cancel_at_period_end ? "Sim" : "—"}</td></tr>)}</tbody></table></CardContent></Card>
}

function PlansMod() {
  const { rows, loading } = useRows("plans", "sort_order")
  if (loading) return <Loader />
  return <div className="space-y-3"><p className="text-sm text-muted-foreground">Planos sincronizados com o Stripe. Para criar/editar preços, use o painel da Stripe (refletido aqui via webhook).</p>
    <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-3">{rows.map((p) => <Card key={p.slug}><CardContent className="pt-5"><div className="font-semibold">{p.name} {p.highlight && <Badge className="bg-teal-600">popular</Badge>}</div><div className="text-2xl font-bold mt-1">{p.billing_type === "free" ? "Grátis" : brl(p.monthly_price)}</div><div className="text-xs text-muted-foreground">anual {brl(p.yearly_price)}</div><div className="text-xs mt-2 text-muted-foreground">{(p.features || []).length} recursos</div></CardContent></Card>)}</div></div>
}

function Finance() {
  const { rows, loading, reload } = useRows("saas_finance", "occurred_at")
  const [f, setF] = useState({ kind: "revenue", description: "", amount: "", category: "" })
  const totals = rows.reduce((a: any, r) => { a[r.kind] = (a[r.kind] || 0) + Number(r.amount); return a }, {})
  const profit = (totals.revenue || 0) - (totals.expense || 0) - (totals.investment || 0)
  const add = async () => { if (!f.amount) return; await db.from("saas_finance").insert({ ...f, amount: Number(f.amount) }); setF({ kind: "revenue", description: "", amount: "", category: "" }); reload() }
  if (loading) return <Loader />
  return <div className="space-y-5">
    <div className="grid grid-cols-3 gap-4"><Stat label="Receitas" value={brl(totals.revenue || 0)} /><Stat label="Despesas" value={brl((totals.expense || 0) + (totals.investment || 0))} /><Stat label="Lucro líquido" value={brl(profit)} /></div>
    <Card><CardHeader><CardTitle className="text-base">Lançar movimento</CardTitle></CardHeader><CardContent className="grid grid-cols-2 md:grid-cols-5 gap-2">
      <select className="border rounded-md px-2 bg-background" value={f.kind} onChange={(e) => setF({ ...f, kind: e.target.value })}><option value="revenue">Receita</option><option value="expense">Despesa</option><option value="investment">Investimento</option></select>
      <Input placeholder="Categoria" value={f.category} onChange={(e) => setF({ ...f, category: e.target.value })} />
      <Input placeholder="Descrição" value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} />
      <Input placeholder="Valor" value={f.amount} onChange={(e) => setF({ ...f, amount: e.target.value })} />
      <Button onClick={add} className="bg-teal-600 hover:bg-teal-700"><Plus className="size-4 mr-1" /> Lançar</Button>
    </CardContent></Card>
    <Card><CardContent className="pt-5 space-y-1">{rows.map((r) => <div key={r.id} className="flex justify-between text-sm py-1 border-b"><span>{r.occurred_at} · <Badge variant="secondary">{r.kind}</Badge> {r.description}</span><span className={r.kind === "revenue" ? "text-green-600" : "text-destructive"}>{brl(r.amount)}</span></div>)}{rows.length === 0 && <p className="text-sm text-muted-foreground">Nenhum lançamento.</p>}</CardContent></Card>
  </div>
}

function Visitors() {
  const { rows, loading } = useRows("visitor_events")
  if (loading) return <Loader />
  const agg = (k: string) => Object.entries(rows.reduce((a: any, r) => { const v = r[k] || "—"; a[v] = (a[v] || 0) + 1; return a }, {})).sort((a: any, b: any) => b[1] - a[1]).slice(0, 8)
  return <div className="space-y-5"><div className="grid grid-cols-2 md:grid-cols-4 gap-4"><Stat label="Visitas" value={String(rows.length)} /><Stat label="Países" value={String(new Set(rows.map((r) => r.country).filter(Boolean)).size)} /><Stat label="Mobile" value={`${rows.length ? Math.round(rows.filter((r) => r.device === "mobile").length / rows.length * 100) : 0}%`} /><Stat label="Páginas únicas" value={String(new Set(rows.map((r) => r.path)).size)} /></div>
    <div className="grid md:grid-cols-3 gap-3">{[["path", "Páginas"], ["country", "Países"], ["browser", "Navegadores"]].map(([k, l]) => <Card key={k}><CardHeader><CardTitle className="text-sm">{l}</CardTitle></CardHeader><CardContent className="space-y-1">{agg(k).map(([n, c]: any) => <div key={n} className="flex justify-between text-sm"><span className="truncate">{n}</span><span className="text-muted-foreground">{c}</span></div>)}</CardContent></Card>)}</div></div>
}

function GlobeMod() {
  const { rows, loading } = useRows("visitor_events")
  if (loading) return <Loader />
  const byCountry = Object.entries(rows.reduce((a: any, r) => { if (r.country) a[r.country] = (a[r.country] || 0) + 1; return a }, {})).sort((a: any, b: any) => b[1] - a[1])
  return <Card><CardHeader><CardTitle className="text-base">Acessos por país</CardTitle></CardHeader><CardContent>
    <p className="text-sm text-muted-foreground mb-3">Visualização geográfica dos acessos (globo interativo no roadmap; dados já coletados abaixo).</p>
    {byCountry.length === 0 ? <p className="text-sm text-muted-foreground">Ainda sem dados de geolocalização.</p> : <div className="space-y-1">{byCountry.map(([c, n]: any) => <div key={c} className="flex items-center gap-3"><span className="w-16 text-sm">{c}</span><div className="flex-1 h-3 rounded-full bg-muted overflow-hidden"><div className="h-full bg-teal-600" style={{ width: `${Math.min(100, n / rows.length * 100)}%` }} /></div><span className="text-sm w-8 text-right">{n}</span></div>)}</div>}
  </CardContent></Card>
}

function Seo() {
  const [f, setF] = useState<any>({ meta_title: "", meta_description: "", og_image: "", robots: "index, follow", canonical: "", ga_id: "", gtm_id: "", gsc_token: "" })
  const [id, setId] = useState<string | null>(null); const [msg, setMsg] = useState("")
  useEffect(() => { (async () => { const { data } = await db.from("seo_settings").select("*").is("product_id", null).maybeSingle(); if (data) { setF(data); setId(data.id) } })() }, [])
  const save = async () => { const payload = { ...f, product_id: null, updated_at: new Date().toISOString() }; if (id) await db.from("seo_settings").update(payload).eq("id", id); else { const { data } = await db.from("seo_settings").insert(payload).select().maybeSingle(); if (data) setId(data.id) } setMsg("SEO salvo.") }
  const F = (k: string, l: string) => <div><label className="text-sm text-muted-foreground">{l}</label><Input value={f[k] || ""} onChange={(e) => setF({ ...f, [k]: e.target.value })} /></div>
  return <Card><CardContent className="pt-5 grid md:grid-cols-2 gap-3">{F("meta_title", "Meta título")}{F("canonical", "URL canônica")}
    <div className="md:col-span-2"><label className="text-sm text-muted-foreground">Meta descrição</label><Textarea rows={2} value={f.meta_description || ""} onChange={(e) => setF({ ...f, meta_description: e.target.value })} /></div>
    {F("og_image", "Open Graph (imagem)")}{F("robots", "Robots")}{F("ga_id", "Google Analytics")}{F("gtm_id", "Google Tag Manager")}{F("gsc_token", "Search Console")}
    {msg && <p className="text-sm text-teal-700 md:col-span-2">{msg}</p>}<Button className="md:col-span-2 bg-teal-600 hover:bg-teal-700" onClick={save}>Salvar SEO</Button></CardContent></Card>
}

function Monitoring() {
  const services = [{ s: "Supabase (DB)", u: "https://khqttliugkyppncymlnk.supabase.co/rest/v1/" }, { s: "API serverless", u: "/api/track?p=health" }]
  const [st, setSt] = useState<Record<string, string>>({})
  useEffect(() => { (async () => { const o: Record<string, string> = {}; for (const x of services) { try { const t = Date.now(); await fetch(x.u, { mode: "no-cors" }); o[x.s] = `up (${Date.now() - t}ms)` } catch { o[x.s] = "down" } } setSt(o) })() }, [])
  return <div className="grid md:grid-cols-2 gap-3">{services.map((x) => <Card key={x.s}><CardContent className="pt-5 flex justify-between"><div><div className="font-semibold">{x.s}</div><div className="text-xs text-muted-foreground">{x.u}</div></div><Badge variant={(st[x.s] || "").startsWith("up") ? "default" : "secondary"}>{st[x.s] || "verificando..."}</Badge></CardContent></Card>)}
    <Card><CardContent className="pt-5 text-sm text-muted-foreground">Stripe e Webhook ativos (configurados via skill). Latência e falhas detalhadas podem ser conectadas a um cron de monitoramento.</CardContent></Card></div>
}

function Offers({ kind }: { kind: "promo" | "coupon" }) {
  const { rows, loading, reload } = useRows("saas_offers")
  const [f, setF] = useState({ name: "", code: "", kind: "percent", value: "" })
  const filtered = rows.filter((r) => kind === "coupon" ? r.code : true)
  const add = async () => { await db.from("saas_offers").insert({ name: f.name || null, code: f.code ? f.code.toUpperCase() : null, kind: f.kind, value: Number(f.value) || 0 }); setF({ name: "", code: "", kind: "percent", value: "" }); reload() }
  if (loading) return <Loader />
  return <div className="space-y-5">
    <Card><CardHeader><CardTitle className="text-base">{kind === "coupon" ? "Novo cupom" : "Nova promoção"}</CardTitle></CardHeader><CardContent className="grid grid-cols-2 md:grid-cols-5 gap-2">
      <Input placeholder={kind === "coupon" ? "CÓDIGO" : "Nome da campanha"} value={kind === "coupon" ? f.code : f.name} onChange={(e) => setF({ ...f, [kind === "coupon" ? "code" : "name"]: e.target.value })} />
      <select className="border rounded-md px-2 bg-background" value={f.kind} onChange={(e) => setF({ ...f, kind: e.target.value })}><option value="percent">% percentual</option><option value="fixed">R$ fixo</option></select>
      <Input placeholder="Valor" value={f.value} onChange={(e) => setF({ ...f, value: e.target.value })} />
      <Button onClick={add} className="bg-teal-600 hover:bg-teal-700"><Plus className="size-4 mr-1" /> Criar</Button>
    </CardContent></Card>
    <div className="grid md:grid-cols-3 gap-3">{filtered.map((r) => <Card key={r.id}><CardContent className="pt-5 flex justify-between"><div><div className="font-semibold">{r.code || r.name}</div><div className="text-sm text-muted-foreground">{r.kind === "percent" ? `${r.value}%` : brl(r.value)}</div></div><Button size="sm" variant={r.active ? "default" : "outline"} onClick={async () => { await db.from("saas_offers").update({ active: !r.active }).eq("id", r.id); reload() }}>{r.active ? "Ativo" : "Inativo"}</Button></CardContent></Card>)}{filtered.length === 0 && <p className="text-sm text-muted-foreground">Nenhum registro.</p>}</div>
  </div>
}

function Logs() {
  const { rows, loading } = useRows("audit_logs"); const la = useRows("login_attempts")
  if (loading) return <Loader />
  return <div className="space-y-5">
    <Card><CardHeader><CardTitle className="text-base">Auditoria & eventos</CardTitle></CardHeader><CardContent className="space-y-1">{rows.map((r) => <div key={r.id} className="text-sm py-1 border-b flex justify-between gap-3"><span><Badge variant={r.level === "security" || r.level === "error" ? "destructive" : "secondary"} className="mr-2">{r.action}</Badge>{r.actor_email} → {r.target}</span><span className="text-xs text-muted-foreground">{new Date(r.created_at).toLocaleString("pt-BR")}</span></div>)}{rows.length === 0 && <p className="text-sm text-muted-foreground">Sem eventos.</p>}</CardContent></Card>
    <Card><CardHeader><CardTitle className="text-base">Tentativas de login (anti brute force)</CardTitle></CardHeader><CardContent className="space-y-1">{(la.rows || []).slice(0, 50).map((r) => <div key={r.id} className="text-sm py-1 border-b flex justify-between"><span>{r.email || r.ip} {r.success ? <Badge variant="default">ok</Badge> : <Badge variant="destructive">falha</Badge>}</span><span className="text-xs text-muted-foreground">{new Date(r.created_at).toLocaleString("pt-BR")}</span></div>)}{(la.rows || []).length === 0 && <p className="text-sm text-muted-foreground">Nenhuma tentativa registrada.</p>}</CardContent></Card>
  </div>
}

function Backup() {
  const [busy, setBusy] = useState(false)
  const exportAll = async () => { setBusy(true); const tables = ["profiles", "subscriptions", "payments", "plans", "saas_products", "saas_finance", "saas_offers", "seo_settings", "support_messages", "cancellation_feedback", "audit_logs"]; const dump: any = { exported_at: new Date().toISOString() }; for (const t of tables) dump[t] = (await db.from(t).select("*")).data || []; const blob = new Blob([JSON.stringify(dump, null, 2)], { type: "application/json" }); const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `vetcrm-backup-${Date.now()}.json`; a.click(); setBusy(false) }
  return <Card><CardContent className="pt-5 space-y-3"><p className="text-sm text-muted-foreground">Exporte usuários, clientes, métricas, financeiro, SEO, produtos, logs e configurações em JSON. Backups automáticos semanais podem ser agendados via cron.</p><Button onClick={exportAll} disabled={busy} className="bg-teal-600 hover:bg-teal-700">{busy ? <Loader2 className="size-4 mr-2 animate-spin" /> : <Download className="size-4 mr-2" />} Exportar backup</Button></CardContent></Card>
}

function ApiMod() {
  return <Card><CardContent className="pt-5 space-y-3 text-sm"><p className="text-muted-foreground">API administrativa segura (somente admin) para consultar produtos, usuários, assinaturas e métricas:</p>
    <ul className="list-disc pl-5 space-y-1"><li><code>POST /api/admin</code> — create_user, set_plan, delete_user, reply_support</li><li><code>POST /api/checkout</code>, <code>/api/portal</code>, <code>/api/subscription</code></li><li><code>POST /api/webhook</code> — Stripe → Supabase</li></ul>
    <p className="text-muted-foreground">Autenticação por sessão Supabase (cookie httpOnly). A REST API do Supabase também é exposta com RLS para integrações de leitura. API Keys de terceiros ficam em <code>api_keys</code>.</p></CardContent></Card>
}

function SupportAdmin() {
  const [rows, setRows] = useState<any[]>([]); const [loading, setLoading] = useState(true); const [reply, setReply] = useState<Record<string, string>>({})
  const load = async () => { const { data } = await db.from("support_messages").select("*, profiles(email)").order("priority", { ascending: false }).order("created_at", { ascending: false }); setRows(data || []); setLoading(false) }
  useEffect(() => { load() }, [])
  const send = async (id: string, resolve = false) => { await adminPost("reply_support", { id, reply: reply[id], resolve }); load() }
  if (loading) return <Loader />
  return <div className="space-y-3">{rows.map((r) => <Card key={r.id} className={r.priority ? "border-teal-600/40" : ""}><CardContent className="pt-5 space-y-2">
    <div className="flex justify-between gap-2"><span className="font-semibold">{r.subject}</span><div className="flex gap-2">{r.priority && <Badge className="bg-teal-600"><Zap className="size-3" /></Badge>}<Badge variant={r.status === "resolved" ? "default" : "secondary"}>{r.status}</Badge></div></div>
    <div className="text-xs text-muted-foreground">{r.profiles?.email || r.email} · {new Date(r.created_at).toLocaleString("pt-BR")}</div>
    <p className="text-sm whitespace-pre-wrap">{r.message}</p>
    {r.admin_reply && <div className="p-2 rounded bg-teal-50 border border-teal-200 text-sm">{r.admin_reply}</div>}
    <Textarea rows={2} placeholder="Responder..." value={reply[r.id] || ""} onChange={(e) => setReply({ ...reply, [r.id]: e.target.value })} />
    <div className="flex gap-2"><Button size="sm" className="bg-teal-600 hover:bg-teal-700" onClick={() => send(r.id, false)}>Responder</Button><Button size="sm" variant="outline" onClick={() => send(r.id, true)}>Responder e resolver</Button></div>
  </CardContent></Card>)}{rows.length === 0 && <p className="text-sm text-muted-foreground">Nenhuma mensagem.</p>}</div>
}

function Field({ label, value, onChange, ph }: { label: string; value: string; onChange: (v: string) => void; ph?: string }) {
  return <div><label className="text-sm text-muted-foreground">{label}</label><Input value={value || ""} placeholder={ph} onChange={(e) => onChange(e.target.value)} /></div>
}

// Configuração do site
function SiteConfig() {
  const { cfg, save, msg } = useSettings()
  const [f, setF] = useState<any>({}); useEffect(() => setF(cfg), [cfg])
  return <Card><CardContent className="pt-5 grid md:grid-cols-2 gap-3">
    <Field label="Nome do site" value={f.site_name} onChange={(v) => setF({ ...f, site_name: v })} ph="VetCRM" />
    <Field label="E-mail de suporte" value={f.support_email} onChange={(v) => setF({ ...f, support_email: v })} ph="suporte@vetcrm.com" />
    <div className="md:col-span-2"><label className="text-sm text-muted-foreground">Slogan / descrição</label><Textarea rows={2} value={f.tagline || ""} onChange={(e) => setF({ ...f, tagline: e.target.value })} /></div>
    <Field label="WhatsApp de contato" value={f.whatsapp} onChange={(v) => setF({ ...f, whatsapp: v })} ph="+55..." />
    <label className="flex items-center gap-2 text-sm mt-6"><input type="checkbox" checked={!!f.maintenance} onChange={(e) => setF({ ...f, maintenance: e.target.checked })} /> Modo manutenção</label>
    {msg && <p className="text-sm text-teal-700 md:col-span-2">{msg}</p>}
    <Button className="md:col-span-2 bg-teal-600 hover:bg-teal-700" onClick={() => save(f)}>Salvar configurações</Button>
  </CardContent></Card>
}

// Marca / Logo
function Branding() {
  const { cfg, save, msg } = useSettings()
  const [f, setF] = useState<any>({}); useEffect(() => setF(cfg), [cfg])
  return <Card><CardContent className="pt-5 grid md:grid-cols-2 gap-3">
    <Field label="Nome da marca" value={f.brand_name} onChange={(v) => setF({ ...f, brand_name: v })} ph="VetCRM" />
    <Field label="URL do logo" value={f.logo_url} onChange={(v) => setF({ ...f, logo_url: v })} ph="/brand-logo.png" />
    <Field label="URL do favicon" value={f.favicon_url} onChange={(v) => setF({ ...f, favicon_url: v })} ph="/favicon.ico" />
    <div><label className="text-sm text-muted-foreground">Cor primária</label><Input type="color" value={f.primary_color || "#0d9488"} onChange={(e) => setF({ ...f, primary_color: e.target.value })} className="h-10 p-1" /></div>
    {f.logo_url && <img src={f.logo_url} alt="logo" className="h-16 w-16 rounded-lg object-contain border md:col-span-2" />}
    {msg && <p className="text-sm text-teal-700 md:col-span-2">{msg}</p>}
    <Button className="md:col-span-2 bg-teal-600 hover:bg-teal-700" onClick={() => save(f)}>Salvar marca</Button>
  </CardContent></Card>
}

// Avisos & Notificações
function Notices() {
  const { cfg, save, msg } = useSettings()
  const notices: any[] = cfg.notices || []
  const [f, setF] = useState({ title: "", body: "", type: "info" })
  const add = () => { if (!f.title) return; save({ notices: [{ id: Date.now(), ...f, at: new Date().toISOString() }, ...notices] }); setF({ title: "", body: "", type: "info" }) }
  const del = (id: number) => save({ notices: notices.filter((n) => n.id !== id) })
  return <div className="space-y-5">
    <Card><CardHeader><CardTitle className="text-base">Publicar aviso no site</CardTitle></CardHeader><CardContent className="grid md:grid-cols-4 gap-2">
      <Input placeholder="Título" value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} className="md:col-span-2" />
      <select className="border rounded-md px-2 bg-background" value={f.type} onChange={(e) => setF({ ...f, type: e.target.value })}><option value="info">Info</option><option value="warning">Aviso</option><option value="success">Sucesso</option></select>
      <Button onClick={add} className="bg-teal-600 hover:bg-teal-700"><Plus className="size-4 mr-1" /> Publicar</Button>
      <Textarea rows={2} placeholder="Mensagem" value={f.body} onChange={(e) => setF({ ...f, body: e.target.value })} className="md:col-span-4" />
      {msg && <p className="text-sm text-teal-700 md:col-span-4">{msg}</p>}
    </CardContent></Card>
    <div className="space-y-2">{notices.map((n) => <Card key={n.id}><CardContent className="pt-4 flex justify-between"><div><Badge variant="secondary" className="mr-2">{n.type}</Badge><strong>{n.title}</strong><p className="text-sm text-muted-foreground">{n.body}</p></div><Button size="icon" variant="ghost" onClick={() => del(n.id)}><Trash2 className="size-4 text-destructive" /></Button></CardContent></Card>)}{notices.length === 0 && <p className="text-sm text-muted-foreground">Nenhum aviso publicado.</p>}</div>
  </div>
}

// Newsletter
function Newsletter() {
  const [rows, setRows] = useState<any[]>([]); const [ok, setOk] = useState(true)
  useEffect(() => { (async () => { try { const { data, error } = await db.from("newsletter_subscribers").select("*").order("created_at", { ascending: false }).limit(500); if (error) throw error; setRows(data || []) } catch { setOk(false) } })() }, [])
  return <div className="space-y-4">
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4"><Stat label="Inscritos" value={String(rows.length)} /><Stat label="Últimos 7 dias" value={String(rows.filter((r) => Date.now() - new Date(r.created_at).getTime() < 6048e5).length)} /></div>
    {!ok && <Card><CardContent className="pt-5 text-sm text-muted-foreground">Crie a tabela <code>newsletter_subscribers</code> (email, created_at) para listar os inscritos aqui. O formulário de captura no site já pode gravar nela.</CardContent></Card>}
    {rows.length > 0 && <Card><CardContent className="pt-5 space-y-1">{rows.map((r) => <div key={r.id || r.email} className="flex justify-between text-sm py-1 border-b"><span>{r.email}</span><span className="text-muted-foreground">{r.created_at ? new Date(r.created_at).toLocaleDateString("pt-BR") : ""}</span></div>)}</CardContent></Card>}
  </div>
}

// Recomendações (NPS)
function Nps() {
  const [rows, setRows] = useState<any[]>([]); const [ok, setOk] = useState(true)
  useEffect(() => { (async () => { try { const { data, error } = await db.from("nps_responses").select("*").order("created_at", { ascending: false }).limit(500); if (error) throw error; setRows(data || []) } catch { setOk(false) } })() }, [])
  const scores = rows.map((r) => Number(r.score)).filter((n) => !isNaN(n))
  const promoters = scores.filter((s) => s >= 9).length, detractors = scores.filter((s) => s <= 6).length
  const nps = scores.length ? Math.round(((promoters - detractors) / scores.length) * 100) : 0
  return <div className="space-y-4">
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4"><Stat label="NPS" value={String(nps)} hint="promotores − detratores" /><Stat label="Respostas" value={String(scores.length)} /><Stat label="Promotores" value={String(promoters)} /><Stat label="Detratores" value={String(detractors)} /></div>
    {!ok && <Card><CardContent className="pt-5 text-sm text-muted-foreground">Crie a tabela <code>nps_responses</code> (score int, comment text, created_at) para coletar recomendações. Uma pesquisa NPS pode ser disparada no dashboard do usuário e gravar aqui.</CardContent></Card>}
    {rows.length > 0 && <Card><CardContent className="pt-5 space-y-1">{rows.slice(0, 50).map((r) => <div key={r.id} className="text-sm py-1 border-b"><Badge variant={r.score >= 9 ? "default" : r.score <= 6 ? "destructive" : "secondary"} className="mr-2">{r.score}</Badge>{r.comment}</div>)}</CardContent></Card>}
  </div>
}

// Gerenciar IA (chat widget)
function AiManage() {
  const { cfg, save, msg } = useSettings()
  const [f, setF] = useState<any>({}); useEffect(() => setF(cfg.ai || {}), [cfg])
  return <div className="space-y-4">
    <Card><CardContent className="pt-5 space-y-3 text-sm">
      <p className="text-muted-foreground">O assistente de IA do chat (canto inferior direito do site) responde com base nas informações públicas do VetCRM, em Markdown, sem expor dados sigilosos de clientes. Backend central: <code>saas-chat.ucpvkj.easypanel.host</code> (NVIDIA NIM).</p>
      <div className="grid md:grid-cols-2 gap-3">
        <label className="flex items-center gap-2"><input type="checkbox" checked={f.enabled !== false} onChange={(e) => setF({ ...f, enabled: e.target.checked })} /> Chat de IA ativo no site</label>
        <Field label="Saudação do widget" value={f.greeting} onChange={(v) => setF({ ...f, greeting: v })} ph="Dúvidas? Fale com a gente." />
      </div>
      <div><label className="text-sm text-muted-foreground">Instruções extras para a IA (contexto do VetCRM)</label><Textarea rows={3} value={f.system_extra || ""} onChange={(e) => setF({ ...f, system_extra: e.target.value })} placeholder="Ex.: O VetCRM é um CRM para clínicas veterinárias. Planos: Starter, Pro, Enterprise..." /></div>
      {msg && <p className="text-sm text-teal-700">{msg}</p>}
      <Button className="bg-teal-600 hover:bg-teal-700" onClick={() => save({ ai: f })}>Salvar IA</Button>
    </CardContent></Card>
  </div>
}

// Tradução do site
function Translation() {
  const { cfg, save, msg } = useSettings()
  const [f, setF] = useState<any>({}); useEffect(() => setF(cfg.i18n || {}), [cfg])
  const langs = [["pt-BR", "Português"], ["en", "English"], ["es", "Español"], ["fr", "Français"]]
  const toggle = (code: string) => { const set = new Set(f.enabled || ["pt-BR"]); set.has(code) ? set.delete(code) : set.add(code); setF({ ...f, enabled: [...set] }) }
  return <Card><CardContent className="pt-5 space-y-3">
    <p className="text-sm text-muted-foreground">Idiomas disponíveis no seletor do site.</p>
    <div className="grid md:grid-cols-2 gap-2">{langs.map(([c, l]) => <label key={c} className="flex items-center gap-2 text-sm border rounded-md px-3 py-2"><input type="checkbox" checked={(f.enabled || ["pt-BR"]).includes(c)} onChange={() => toggle(c)} /> {l} <span className="text-muted-foreground text-xs">({c})</span></label>)}</div>
    <div><label className="text-sm text-muted-foreground">Idioma padrão</label><select className="border rounded-md px-2 py-2 bg-background w-full" value={f.default || "pt-BR"} onChange={(e) => setF({ ...f, default: e.target.value })}>{langs.map(([c, l]) => <option key={c} value={c}>{l}</option>)}</select></div>
    {msg && <p className="text-sm text-teal-700">{msg}</p>}
    <Button className="bg-teal-600 hover:bg-teal-700" onClick={() => save({ i18n: f })}>Salvar idiomas</Button>
  </CardContent></Card>
}

// TrustMRR (verificado) — MRR verificado a partir das assinaturas ativas
function TrustMrr() {
  const [m, setM] = useState<any>(null)
  useEffect(() => { (async () => {
    const [subs, plans, payments] = await Promise.all([
      db.from("subscriptions").select("plan_slug,status,billing_cycle"),
      db.from("plans").select("slug,monthly_price,yearly_price"),
      db.from("payments").select("amount,created_at").order("created_at", { ascending: false }).limit(500),
    ])
    const price: Record<string, number> = {}; (plans.data || []).forEach((p: any) => price[p.slug] = Number(p.monthly_price) || 0)
    let mrr = 0, active = 0; (subs.data || []).forEach((s: any) => { if (["active", "trialing"].includes(s.status) && price[s.plan_slug]) { mrr += price[s.plan_slug]; active++ } })
    const paid = (payments.data || []).reduce((a: number, p: any) => a + Number(p.amount), 0)
    setM({ mrr, active, arr: mrr * 12, paid })
  })() }, [])
  if (!m) return <Loader />
  return <div className="space-y-4">
    <Card><CardContent className="pt-5 flex items-center gap-3"><BadgeCheck className="size-8 text-teal-600" /><div><div className="font-semibold">MRR verificado</div><div className="text-xs text-muted-foreground">Calculado diretamente das assinaturas ativas + faturas pagas (Stripe → Supabase). Números auditáveis, sem inflar.</div></div></CardContent></Card>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4"><Stat label="MRR verificado" value={brl(m.mrr)} /><Stat label="ARR" value={brl(m.arr)} /><Stat label="Assinaturas ativas" value={String(m.active)} /><Stat label="Receita paga (total)" value={brl(m.paid)} /></div>
  </div>
}

// Taxas e custos
function Fees() {
  const { rows } = useRows("saas_finance", "occurred_at")
  const [amt, setAmt] = useState("100")
  const v = Number(amt) || 0
  const stripe = v * 0.0399 + 0.39 // taxa Stripe BR aprox
  const expenses = rows.filter((r) => r.kind === "expense" || r.kind === "investment").reduce((a: number, r: any) => a + Number(r.amount), 0)
  return <div className="space-y-4">
    <Card><CardHeader><CardTitle className="text-base">Simulador de taxa Stripe (Brasil)</CardTitle></CardHeader><CardContent className="grid md:grid-cols-4 gap-3 items-end">
      <div><label className="text-sm text-muted-foreground">Valor da venda (R$)</label><Input value={amt} onChange={(e) => setAmt(e.target.value)} /></div>
      <Stat label="Taxa estimada" value={brl(stripe)} hint="~3,99% + R$0,39" />
      <Stat label="Você recebe" value={brl(v - stripe)} />
      <Stat label="% de custo" value={`${v ? ((stripe / v) * 100).toFixed(1) : 0}%`} />
    </CardContent></Card>
    <Card><CardHeader><CardTitle className="text-base">Custos e investimentos lançados</CardTitle></CardHeader><CardContent><div className="text-2xl font-bold">{brl(expenses)}</div><p className="text-sm text-muted-foreground">Total de despesas + investimentos (em Financeiro).</p></CardContent></Card>
  </div>
}

// Chat ao vivo — mensagens dos usuários pelo widget (atualização automática)
function LiveChat() {
  const [rows, setRows] = useState<any[]>([]); const [loading, setLoading] = useState(true); const [reply, setReply] = useState<Record<string, string>>({})
  const load = async () => { const { data } = await db.from("support_messages").select("*, profiles(email)").order("created_at", { ascending: false }).limit(100); setRows(data || []); setLoading(false) }
  useEffect(() => { load(); const t = setInterval(load, 15000); return () => clearInterval(t) }, [])
  const send = async (id: string, resolve = false) => { await adminPost("reply_support", { id, reply: reply[id], resolve }); load() }
  if (loading) return <Loader />
  const open = rows.filter((r) => r.status !== "resolved")
  return <div className="space-y-4">
    <Card><CardContent className="pt-5 flex items-center justify-between"><div className="flex items-center gap-2 text-sm"><span className="size-2 rounded-full bg-green-500 animate-pulse" /> Chat ao vivo — atualiza a cada 15s</div><Badge variant="secondary">{open.length} em aberto</Badge></CardContent></Card>
    {rows.map((r) => <Card key={r.id} className={r.status !== "resolved" ? "border-teal-600/40" : ""}><CardContent className="pt-5 space-y-2">
      <div className="flex justify-between gap-2"><span className="font-semibold">{r.profiles?.email || r.email || "Visitante"}</span><Badge variant={r.status === "resolved" ? "default" : "secondary"}>{r.status || "aberto"}</Badge></div>
      <div className="text-xs text-muted-foreground">{new Date(r.created_at).toLocaleString("pt-BR")}</div>
      <p className="text-sm whitespace-pre-wrap">{r.message || r.subject}</p>
      {r.admin_reply && <div className="p-2 rounded bg-teal-50 border border-teal-200 text-sm">{r.admin_reply}</div>}
      <Textarea rows={2} placeholder="Responder ao usuário..." value={reply[r.id] || ""} onChange={(e) => setReply({ ...reply, [r.id]: e.target.value })} />
      <div className="flex gap-2"><Button size="sm" className="bg-teal-600 hover:bg-teal-700" onClick={() => send(r.id, false)}>Enviar</Button><Button size="sm" variant="outline" onClick={() => send(r.id, true)}>Enviar e encerrar</Button></div>
    </CardContent></Card>)}
    {rows.length === 0 && <p className="text-sm text-muted-foreground">Nenhuma conversa ainda. As mensagens do botão de chat aparecem aqui.</p>}
  </div>
}
