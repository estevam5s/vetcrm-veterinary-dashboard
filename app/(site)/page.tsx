import Image from "next/image"
import Link from "next/link"
import {
  Activity,
  Bot,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  FileText,
  LayoutDashboard,
  PawPrint,
  ShieldCheck,
  Users,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { FeedbackWidget } from "@/components/feedback-widget"

const metrics = [
  { value: "360", label: "visao do paciente" },
  { value: "24h", label: "rotina organizada" },
  { value: "IA", label: "apoio ao atendimento" },
]

const features = [
  {
    icon: LayoutDashboard,
    title: "Dashboard da clinica",
    text: "Acompanhe agenda, pacientes, tutores e indicadores essenciais em uma tela operacional.",
  },
  {
    icon: PawPrint,
    title: "Cadastro completo de pets",
    text: "Organize especie, raca, idade, peso, tutor responsavel e observacoes importantes.",
  },
  {
    icon: Users,
    title: "Gestao de tutores",
    text: "Mantenha contatos, historico de relacionamento e vinculo com todos os animais.",
  },
  {
    icon: CalendarCheck,
    title: "Agenda de atendimentos",
    text: "Controle consultas, retornos, vacinas, procedimentos e proximos passos da equipe.",
  },
  {
    icon: FileText,
    title: "Prontuario e historico",
    text: "Registre evolucao clinica, prescricoes, exames, diagnosticos e anotacoes por pet.",
  },
  {
    icon: Bot,
    title: "Assistente inteligente",
    text: "Use IA para acelerar respostas, organizar informacoes e apoiar a rotina veterinaria.",
  },
]

const workflow = [
  "Cadastre tutor e pet uma unica vez.",
  "Agende consultas, retornos e procedimentos.",
  "Registre o atendimento no prontuario.",
  "Acompanhe indicadores e pendencias no painel.",
]

export default function HomePage() {
  return (
    <main className="flex-1">
      <section className="border-b bg-background">
        <div className="container grid gap-10 px-4 py-14 md:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
          <div className="flex flex-col justify-center gap-6">
            <Badge className="w-fit" variant="outline">
              SaaS para clinicas veterinarias
            </Badge>
            <div className="space-y-5">
              <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                Gerencie pets, tutores, agenda e prontuarios em um unico painel.
              </h1>
              <p className="max-w-2xl text-lg text-muted-foreground">
                O VetCRM conecta o site da clinica ao dashboard operacional para centralizar atendimentos, historico clinico e acompanhamento dos pacientes.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button size="lg" asChild>
                <Link href="/dashboard">
                  <LayoutDashboard className="size-5" />
                  Acessar painel
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/appointments">
                  <CalendarCheck className="size-5" />
                  Ver agenda
                </Link>
              </Button>
            </div>
            <div className="grid max-w-xl grid-cols-3 gap-3 pt-2">
              {metrics.map((metric) => (
                <div key={metric.label} className="rounded-lg border bg-card p-4">
                  <div className="text-2xl font-bold text-primary">{metric.value}</div>
                  <div className="mt-1 text-xs text-muted-foreground">{metric.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative min-h-[360px] overflow-hidden rounded-lg border bg-muted">
            <Image
              src="https://images.unsplash.com/photo-1576201836106-db1758fd1c97?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3"
              alt="Veterinaria atendendo um pet"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-lg bg-white/12 p-3 backdrop-blur">
                  <PawPrint className="mb-2 size-5" />
                  <p className="text-sm font-medium">Pacientes sempre rastreaveis</p>
                </div>
                <div className="rounded-lg bg-white/12 p-3 backdrop-blur">
                  <ClipboardList className="mb-2 size-5" />
                  <p className="text-sm font-medium">Historico clinico organizado</p>
                </div>
                <div className="rounded-lg bg-white/12 p-3 backdrop-blur">
                  <Activity className="mb-2 size-5" />
                  <p className="text-sm font-medium">Rotina da equipe visivel</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="recursos" className="py-14 md:py-18">
        <div className="container px-4 md:px-6">
          <div className="mb-8 max-w-2xl">
            <Badge variant="outline">Recursos</Badge>
            <h2 className="mt-3 text-3xl font-bold">Tudo que o dashboard ja entrega para a operacao.</h2>
            <p className="mt-3 text-muted-foreground">
              O site apresenta o produto e o painel concentra o trabalho diario da clinica veterinaria.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.title}>
                <CardContent className="p-6">
                  <feature.icon className="mb-4 size-8 text-primary" />
                  <h3 className="text-lg font-semibold">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{feature.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="fluxo" className="border-y bg-muted py-14 md:py-18">
        <div className="container grid gap-10 px-4 md:px-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <Badge variant="outline">Fluxo de atendimento</Badge>
            <h2 className="mt-3 text-3xl font-bold">Da recepcao ao prontuario sem perder informacao.</h2>
            <p className="mt-3 text-muted-foreground">
              O VetCRM foi pensado para clinicas que precisam de uma rotina clara, rapida e auditavel.
            </p>
          </div>
          <div className="grid gap-3">
            {workflow.map((item, index) => (
              <div key={item} className="flex items-start gap-4 rounded-lg border bg-background p-4">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary text-sm font-bold text-primary-foreground">
                  {index + 1}
                </div>
                <p className="pt-1 text-sm font-medium">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="planos" className="py-14 md:py-18">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
            <div className="rounded-lg border bg-card p-6 md:p-8">
              <Badge>Pronto para testar</Badge>
              <h2 className="mt-4 text-3xl font-bold">Comece pelo painel integrado.</h2>
              <p className="mt-3 text-muted-foreground">
                Use os dados demonstrativos para navegar por pets, tutores, agenda, prontuarios e assistente IA.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button size="lg" asChild>
                  <Link href="/dashboard">
                    <LayoutDashboard className="size-5" />
                    Abrir dashboard
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/pets">
                    <PawPrint className="size-5" />
                    Ver pacientes
                  </Link>
                </Button>
              </div>
            </div>
            <div className="rounded-lg border bg-background p-6 md:p-8">
              <h3 className="text-xl font-semibold">Ideal para operar com consistencia</h3>
              <div className="mt-5 space-y-4">
                {[
                  "Centralizacao dos dados de pacientes e tutores.",
                  "Controle de agenda, retornos e historico clinico.",
                  "Interface responsiva para desktop e mobile.",
                  "Base pronta para evoluir para cobranca e assinaturas SaaS.",
                ].map((item) => (
                  <div key={item} className="flex gap-3">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
                    <span className="text-sm text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex items-center gap-3 rounded-lg bg-muted p-4">
                <ShieldCheck className="size-6 text-primary" />
                <p className="text-sm text-muted-foreground">
                  Estrutura separada em `sistema`, preservando os projetos originais.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <FeedbackWidget />
    </main>
  )
}
