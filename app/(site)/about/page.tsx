import type { Metadata } from "next"
import Link from "next/link"
import { Heart, ShieldCheck, Sparkles, Stethoscope, CalendarCheck, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Sobre",
  description: "Conheça o VetCRM: o sistema de gestão criado para clínicas veterinárias organizarem pets, tutores, agenda, prontuários e atendimento com apoio de IA.",
  alternates: { canonical: "/about" },
}

const VALORES = [
  { icon: Heart, title: "Cuidado em primeiro lugar", text: "Ajudamos sua equipe a dedicar mais tempo aos animais e menos à burocracia do dia a dia." },
  { icon: ShieldCheck, title: "Segurança e privacidade", text: "Dados isolados por clínica, criptografia em trânsito e controle de acesso por perfil, com foco na adequação à LGPD." },
  { icon: Sparkles, title: "Tecnologia com propósito", text: "Assistente de IA que apoia a organização e a redação — a decisão clínica é sempre do profissional habilitado." },
  { icon: Stethoscope, title: "Feito para a rotina veterinária", text: "Construído junto de clínicas reais: agenda, prontuário e pacientes pensados para o fluxo do consultório." },
]

const PASSOS = [
  { icon: CalendarCheck, title: "Organize a agenda", text: "Centralize atendimentos, status e lembretes de retorno e vacinação em um só lugar." },
  { icon: Stethoscope, title: "Acompanhe os pacientes", text: "Cadastro completo de pets e tutores, com histórico e vínculos sempre acessíveis." },
  { icon: FileText, title: "Registre o prontuário", text: "Consultas, vacinas, cirurgias e exames documentados, com apoio do assistente de IA." },
]

export default function AboutPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="mb-10 text-center max-w-2xl mx-auto">
        <span className="inline-flex items-center gap-2 rounded-full bg-teal-600/10 px-3 py-1 text-sm font-medium text-teal-700">
          <Stethoscope className="size-4" /> Sobre o VetCRM
        </span>
        <h1 className="mt-4 text-3xl md:text-4xl font-bold">A gestão da sua clínica, simples e completa</h1>
        <p className="mt-3 text-muted-foreground">
          O VetCRM nasceu para tirar as clínicas veterinárias das planilhas e papéis soltos, reunindo pets, tutores,
          agenda, prontuários e atendimento com apoio de inteligência artificial em uma plataforma só.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-center mb-16">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Nossa missão</h2>
          <p className="text-muted-foreground">
            Acreditamos que profissionais de medicina veterinária deveriam passar mais tempo cuidando de animais e menos
            tempo brigando com a burocracia. Por isso criamos uma ferramenta acessível, em português e em reais, que
            cresce junto com a clínica — do consultório individual à rede com múltiplas unidades.
          </p>
          <p className="text-muted-foreground">
            Cada recurso é pensado para a realidade brasileira: limites por uso (pets, tutores, agendamentos), suporte em
            português e um caminho claro de evolução, do plano gratuito ao Enterprise.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button asChild className="bg-teal-600 hover:bg-teal-700"><Link href="/register">Começar grátis</Link></Button>
            <Button asChild variant="outline"><Link href="/preco">Ver planos</Link></Button>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-3 md:grid-cols-1 lg:grid-cols-3">
          {[{ v: "100%", l: "em português" }, { v: "7 dias", l: "de teste grátis" }, { v: "IA", l: "apoio ao atendimento" }].map((s) => (
            <div key={s.l} className="rounded-xl border bg-card p-6 text-center">
              <div className="text-3xl font-bold text-teal-600">{s.v}</div>
              <div className="text-sm text-muted-foreground mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-16">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold">Nossos valores</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mt-2">O que guia cada decisão de produto no VetCRM.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {VALORES.map((v) => (
            <div key={v.title} className="bg-card rounded-xl border p-6 text-center transition-shadow hover:shadow-md">
              <div className="size-12 bg-teal-600/10 rounded-full flex items-center justify-center text-teal-600 mx-auto mb-4"><v.icon className="size-6" /></div>
              <h3 className="font-semibold text-lg mb-2">{v.title}</h3>
              <p className="text-muted-foreground text-sm">{v.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-16">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold">Como o VetCRM ajuda</h2>
        </div>
        <div className="grid sm:grid-cols-3 gap-6">
          {PASSOS.map((p, i) => (
            <div key={p.title} className="relative bg-card rounded-xl border p-6">
              <div className="absolute -top-3 -left-3 size-8 rounded-full bg-teal-600 text-white flex items-center justify-center text-sm font-bold">{i + 1}</div>
              <p.icon className="size-7 text-teal-600 mb-3" />
              <h3 className="font-semibold text-lg mb-1">{p.title}</h3>
              <p className="text-muted-foreground text-sm">{p.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-br from-teal-600 to-emerald-700 text-white rounded-2xl p-8 md:p-12 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-3">Pronto para organizar sua clínica?</h2>
        <p className="max-w-2xl mx-auto mb-6 text-white/80">Crie sua conta gratuita em minutos. Sem cartão de crédito para o plano Inicial.</p>
        <Button size="lg" variant="secondary" asChild><Link href="/register">Criar conta gratuita</Link></Button>
      </div>
    </div>
  )
}
