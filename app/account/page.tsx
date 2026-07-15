"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { useSubscription } from "@/hooks/use-subscription"
import { AppLayout } from "@/components/app-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Loader2 } from "lucide-react"

const fmt = (v: number) => Number(v).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
const REASONS = ["Muito caro", "Faltam recursos", "Difícil de usar", "Encontrei outra solução", "Não preciso mais", "Outro"]

export default function AccountPage() {
  const supabase = createClient()
  const router = useRouter()
  const { planSlug, status, fullName, email } = useSubscription()
  const [name, setName] = useState("")
  const [payments, setPayments] = useState<any[]>([])
  const [confirmDel, setConfirmDel] = useState(false)
  const [reason, setReason] = useState("")
  const [comment, setComment] = useState("")
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState("")

  useEffect(() => { setName(fullName) }, [fullName])
  useEffect(() => {
    (async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return
      const { data } = await supabase.from("payments").select("*").eq("user_id", user.id).order("created_at", { ascending: false })
      setPayments(data || [])
    })()
  }, [])

  async function saveName() {
    setBusy(true); setMsg("")
    const { data: { user } } = await supabase.auth.getUser()
    await supabase.from("profiles").update({ full_name: name }).eq("id", user!.id)
    setMsg("Perfil atualizado."); setBusy(false)
  }

  async function deleteAccount() {
    setBusy(true)
    try {
      await fetch("/api/subscription", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "delete_account", reason, comment }) })
      await supabase.auth.signOut()
      router.push("/"); router.refresh()
    } finally { setBusy(false) }
  }

  return (
    <AppLayout breadcrumbs={[{ label: "Minha conta" }]}>
      <main className="container mx-auto px-4 py-8 max-w-3xl space-y-6">
        <h1 className="text-2xl font-bold">Minha conta</h1>

        <Card>
          <CardHeader><CardTitle className="text-lg">Perfil</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-1.5"><Label>Nome</Label><Input value={name} onChange={(e) => setName(e.target.value)} /></div>
            <div className="space-y-1.5"><Label>E-mail</Label><Input value={email} disabled /></div>
            <div className="text-sm text-muted-foreground">Plano atual: <strong className="capitalize text-foreground">{planSlug}</strong> · {status}</div>
            {msg && <p className="text-sm text-teal-700">{msg}</p>}
            <Button onClick={saveName} disabled={busy} className="bg-teal-600 hover:bg-teal-700">Salvar</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-lg">Histórico de pagamentos</CardTitle></CardHeader>
          <CardContent>
            {payments.length === 0 ? <p className="text-sm text-muted-foreground">Nenhum pagamento ainda.</p> : (
              <div className="space-y-1 text-sm">{payments.map((p) => (
                <div key={p.id} className="flex justify-between border-b py-2"><span>{new Date(p.created_at).toLocaleDateString("pt-BR")} · {p.plan_slug}</span>
                  <span className="flex items-center gap-3">{fmt(p.amount)} {p.invoice_url && <a className="text-teal-600 underline" href={p.invoice_url} target="_blank" rel="noreferrer">recibo</a>}</span></div>
              ))}</div>
            )}
          </CardContent>
        </Card>

        <Card className="border-destructive/30">
          <CardHeader><CardTitle className="text-lg text-destructive">Encerrar conta</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-muted-foreground">Ao excluir sua conta, a assinatura é cancelada e seus dados são removidos (o e-mail volta a ficar disponível).</p>
            {!confirmDel ? <Button variant="outline" className="text-destructive border-destructive/40" onClick={() => setConfirmDel(true)}>Quero excluir minha conta</Button> : (
              <div className="space-y-3 p-4 rounded-lg border bg-destructive/5">
                <p className="text-sm font-medium">Conta-nos o motivo (nos ajuda a melhorar):</p>
                <select className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm" value={reason} onChange={(e) => setReason(e.target.value)}>
                  <option value="">Selecione um motivo</option>{REASONS.map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
                <Textarea placeholder="Comentário (opcional)" rows={3} value={comment} onChange={(e) => setComment(e.target.value)} />
                <div className="flex gap-2">
                  <Button variant="destructive" disabled={busy} onClick={deleteAccount}>{busy ? <Loader2 className="size-4 animate-spin" /> : "Excluir definitivamente"}</Button>
                  <Button variant="ghost" onClick={() => setConfirmDel(false)}>Cancelar</Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </AppLayout>
  )
}
