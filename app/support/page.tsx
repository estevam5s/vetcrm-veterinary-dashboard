"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { useSubscription } from "@/hooks/use-subscription"
import { AppLayout } from "@/components/app-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Loader2, Send, Zap } from "lucide-react"

export default function SupportPage() {
  const supabase = createClient()
  const { isPro, planSlug } = useSubscription()
  const [tickets, setTickets] = useState<any[]>([])
  const [subject, setSubject] = useState("")
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)

  async function load() {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return
    const { data } = await supabase.from("support_messages").select("*").eq("user_id", user.id).order("created_at", { ascending: false })
    setTickets(data || []); setLoading(false)
  }
  useEffect(() => { load() }, [])

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!subject.trim() || !message.trim()) return
    setSending(true)
    const { data: { user } } = await supabase.auth.getUser()
    await supabase.from("support_messages").insert({ user_id: user!.id, email: user!.email, subject: subject.trim(), message: message.trim(), priority: isPro })
    setSubject(""); setMessage(""); setSending(false); load()
  }

  return (
    <AppLayout breadcrumbs={[{ label: "Suporte" }]}>
      <main className="container mx-auto px-4 py-8 max-w-3xl space-y-8">
        <h1 className="text-2xl font-bold">Suporte</h1>
        <Card className={isPro ? "border-teal-600/40" : ""}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">Abrir chamado {isPro ? <Badge className="bg-teal-600"><Zap className="size-3 mr-1" /> Prioritário</Badge> : <Badge variant="secondary">Padrão</Badge>}</CardTitle>
            <p className="text-sm text-muted-foreground">{isPro ? `Seu plano ${planSlug} tem atendimento prioritário.` : "Nos planos Pro e Enterprise seu atendimento é prioritário."}</p>
          </CardHeader>
          <CardContent>
            <form onSubmit={submit} className="space-y-3">
              <Input placeholder="Assunto" value={subject} onChange={(e) => setSubject(e.target.value)} maxLength={120} required />
              <Textarea placeholder="Descreva sua dúvida ou problema..." rows={5} value={message} onChange={(e) => setMessage(e.target.value)} maxLength={2000} required />
              <Button type="submit" disabled={sending} className="bg-teal-600 hover:bg-teal-700">{sending ? <Loader2 className="size-4 mr-2 animate-spin" /> : <Send className="size-4 mr-2" />} Enviar</Button>
            </form>
          </CardContent>
        </Card>
        <div className="space-y-3">
          <h2 className="text-lg font-semibold">Seus chamados</h2>
          {loading ? <div className="flex justify-center py-8"><Loader2 className="size-6 animate-spin text-teal-600" /></div>
            : tickets.length === 0 ? <p className="text-sm text-muted-foreground">Nenhum chamado ainda.</p>
            : tickets.map((t) => (
              <Card key={t.id}><CardContent className="pt-5 space-y-2">
                <div className="flex items-center justify-between gap-2"><span className="font-semibold">{t.subject}</span>
                  <div className="flex gap-2">{t.priority && <Badge className="bg-teal-600"><Zap className="size-3" /></Badge>}<Badge variant={t.status === "resolved" ? "default" : "secondary"}>{t.status === "resolved" ? "Resolvido" : "Aberto"}</Badge></div>
                </div>
                <p className="text-sm text-muted-foreground whitespace-pre-wrap">{t.message}</p>
                {t.admin_reply && <div className="p-3 rounded-lg bg-teal-50 border border-teal-200"><p className="text-xs font-semibold text-teal-700 mb-1">Resposta da equipe</p><p className="text-sm whitespace-pre-wrap">{t.admin_reply}</p></div>}
                <p className="text-xs text-muted-foreground">{new Date(t.created_at).toLocaleString("pt-BR")}</p>
              </CardContent></Card>
            ))}
        </div>
      </main>
    </AppLayout>
  )
}
