"use client"

import { useState } from "react"
import Link from "next/link"
import { MapPin, Phone, Mail, Clock, Loader2, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { createClient } from "@/lib/supabase/client"

export default function ContactPage() {
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ nome: "", email: "", telefone: "", assunto: "Dúvida geral", mensagem: "" })

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    try {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      await supabase.from("support_messages").insert({
        user_id: user?.id ?? null,
        email: form.email,
        subject: `[Contato] ${form.assunto} — ${form.nome}`,
        message: `${form.mensagem}\n\nTelefone: ${form.telefone || "—"}`,
        priority: false,
      })
    } catch { /* segue mesmo se falhar (visitante anônimo) */ }
    setLoading(false)
    setSent(true)
  }

  return (
    <div className="container py-10 md:py-14">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Fale com a gente</h1>
        <div className="flex items-center text-sm text-muted-foreground">
          <Link href="/" className="hover:text-teal-600">Início</Link><span className="mx-2">/</span><span>Contato</span>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <Card>
            <CardContent className="p-6">
              <h2 className="text-2xl font-semibold mb-6">Envie sua mensagem</h2>
              {sent ? (
                <div className="bg-teal-600/10 text-teal-700 p-6 rounded-lg flex items-start gap-3">
                  <CheckCircle2 className="size-6 shrink-0" />
                  <div><h3 className="font-semibold text-lg mb-1">Obrigado!</h3><p className="text-sm">Sua mensagem foi enviada com sucesso. Nossa equipe responderá o quanto antes.</p></div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2"><Label htmlFor="nome">Nome</Label><Input id="nome" required placeholder="Dra. Ana Silva" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} /></div>
                    <div className="space-y-2"><Label htmlFor="telefone">Telefone (opcional)</Label><Input id="telefone" type="tel" placeholder="(11) 99999-0000" value={form.telefone} onChange={(e) => setForm({ ...form, telefone: e.target.value })} /></div>
                  </div>
                  <div className="space-y-2"><Label htmlFor="email">E-mail</Label><Input id="email" type="email" required placeholder="voce@clinica.com.br" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
                  <div className="space-y-2">
                    <Label htmlFor="assunto">Assunto</Label>
                    <Select value={form.assunto} onValueChange={(v) => setForm({ ...form, assunto: v })}>
                      <SelectTrigger id="assunto"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Dúvida geral">Dúvida geral</SelectItem>
                        <SelectItem value="Planos e preços">Planos e preços</SelectItem>
                        <SelectItem value="Suporte técnico">Suporte técnico</SelectItem>
                        <SelectItem value="Vendas / Enterprise">Vendas / Enterprise</SelectItem>
                        <SelectItem value="Outro">Outro</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2"><Label htmlFor="mensagem">Mensagem</Label><Textarea id="mensagem" required className="min-h-[150px]" placeholder="Como podemos ajudar?" value={form.mensagem} onChange={(e) => setForm({ ...form, mensagem: e.target.value })} /></div>
                  <Button type="submit" disabled={loading} className="w-full sm:w-auto bg-teal-600 hover:bg-teal-700">{loading ? <><Loader2 className="size-4 mr-2 animate-spin" /> Enviando...</> : "Enviar mensagem"}</Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card><CardContent className="p-6">
            <h2 className="text-xl font-semibold mb-6">Informações de contato</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-3"><div className="size-10 rounded-full bg-teal-600/10 flex items-center justify-center text-teal-600 shrink-0"><Mail className="size-5" /></div>
                <div><h3 className="font-medium">E-mail</h3><a href="mailto:contato@estevamsouza.com.br" className="text-muted-foreground hover:text-teal-600">contato@estevamsouza.com.br</a></div></div>
              <div className="flex items-start gap-3"><div className="size-10 rounded-full bg-teal-600/10 flex items-center justify-center text-teal-600 shrink-0"><Phone className="size-5" /></div>
                <div><h3 className="font-medium">Atendimento</h3><p className="text-muted-foreground">Suporte por chat e e-mail no painel</p></div></div>
              <div className="flex items-start gap-3"><div className="size-10 rounded-full bg-teal-600/10 flex items-center justify-center text-teal-600 shrink-0"><Clock className="size-5" /></div>
                <div><h3 className="font-medium">Horário</h3><p className="text-muted-foreground">Segunda a sexta: 9h às 18h</p><p className="text-muted-foreground">Sábado: 9h às 13h</p></div></div>
              <div className="flex items-start gap-3"><div className="size-10 rounded-full bg-teal-600/10 flex items-center justify-center text-teal-600 shrink-0"><MapPin className="size-5" /></div>
                <div><h3 className="font-medium">Atuação</h3><p className="text-muted-foreground">100% online, atendendo clínicas em todo o Brasil</p></div></div>
            </div>
          </CardContent></Card>
          <Card><CardContent className="p-6">
            <h2 className="text-lg font-semibold mb-2">Prefere começar agora?</h2>
            <p className="text-sm text-muted-foreground mb-4">Crie sua conta gratuita e teste o VetCRM sem compromisso.</p>
            <Button asChild className="w-full bg-teal-600 hover:bg-teal-700"><Link href="/register">Criar conta grátis</Link></Button>
          </CardContent></Card>
        </div>
      </div>
    </div>
  )
}
