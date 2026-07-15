'use client'

import { usePets, useOwners, useAppointments, useMedicalRecords } from '@/lib/data-store'
import { useSubscription } from '@/hooks/use-subscription'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { PetAvatar } from '@/components/avatars'
import {
  PawPrint, Users, Calendar, Clock, CheckCircle, AlertCircle, Search, Plus, FileText,
  ChevronRight, TrendingUp, Sparkles, CreditCard, Stethoscope,
} from 'lucide-react'
import Link from 'next/link'
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid,
  Tooltip as RTooltip, ResponsiveContainer,
} from 'recharts'

const SPECIES_LABEL: Record<string, string> = { dog: 'Cães', cat: 'Gatos', bird: 'Aves', rabbit: 'Coelhos', reptile: 'Répteis', other: 'Outros' }
const TYPE_LABEL: Record<string, string> = { checkup: 'Consulta', vaccination: 'Vacina', surgery: 'Cirurgia', grooming: 'Banho/Tosa', emergency: 'Emergência', 'follow-up': 'Retorno' }
const STATUS: Record<string, { variant: 'default' | 'secondary' | 'destructive' | 'outline'; label: string }> = {
  scheduled: { variant: 'secondary', label: 'Agendado' }, confirmed: { variant: 'default', label: 'Confirmado' },
  'in-progress': { variant: 'outline', label: 'Em andamento' }, completed: { variant: 'secondary', label: 'Concluído' },
  cancelled: { variant: 'destructive', label: 'Cancelado' },
}
const CHART_COLORS = ['#0d9488', '#0ea5e9', '#f59e0b', '#ec4899', '#22c55e', '#94a3b8']
const MONTHS = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez']

export function DashboardContent() {
  const { pets } = usePets()
  const { owners } = useOwners()
  const { appointments } = useAppointments()
  const { records } = useMedicalRecords()
  const { fullName, planSlug, isPro } = useSubscription()

  const today = new Date().toISOString().split('T')[0]
  const todayAppointments = appointments.filter((a) => a.date === today)
  const upcoming = appointments
    .filter((a) => a.date >= today && a.status !== 'completed' && a.status !== 'cancelled')
    .sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time))

  const stats = [
    { title: 'Pets', value: pets.length, icon: PawPrint, href: '/pets', color: 'text-teal-600', bg: 'bg-teal-500/10', action: 'Ver todos os pets' },
    { title: 'Tutores', value: owners.length, icon: Users, href: '/owners', color: 'text-sky-600', bg: 'bg-sky-500/10', action: 'Ver tutores' },
    { title: 'Hoje', value: todayAppointments.length, icon: Calendar, href: '/appointments', color: 'text-amber-600', bg: 'bg-amber-500/10', action: 'Ver agenda' },
    { title: 'Pendentes', value: appointments.filter((a) => a.status === 'scheduled').length, icon: Clock, href: '/appointments', color: 'text-rose-600', bg: 'bg-rose-500/10', action: 'Gerenciar' },
  ]

  // Atendimentos por mês (últimos 6 meses)
  const now = new Date()
  const monthly = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (5 - i), 1)
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
    const count = appointments.filter((a) => (a.date || '').startsWith(key)).length
    return { mes: MONTHS[d.getMonth()], atendimentos: count }
  })

  // Distribuição por espécie
  const bySpecies = Object.entries(pets.reduce((acc: Record<string, number>, p) => { acc[p.species] = (acc[p.species] || 0) + 1; return acc }, {}))
    .map(([k, v]) => ({ name: SPECIES_LABEL[k] || k, value: v }))

  // Atendimentos por tipo
  const byType = Object.entries(appointments.reduce((acc: Record<string, number>, a) => { acc[a.type] = (acc[a.type] || 0) + 1; return acc }, {}))
    .map(([k, v]) => ({ tipo: TYPE_LABEL[k] || k, total: v }))

  const shortcuts = [
    { label: 'Novo agendamento', href: '/appointments', icon: Calendar, bg: 'bg-teal-600' },
    { label: 'Cadastrar pet', href: '/pets', icon: PawPrint, bg: 'bg-sky-600' },
    { label: 'Cadastrar tutor', href: '/owners', icon: Users, bg: 'bg-violet-600' },
    { label: 'Novo prontuário', href: '/medical-records', icon: FileText, bg: 'bg-amber-600' },
    { label: 'Assistente IA', href: '/assistant', icon: Sparkles, bg: 'bg-emerald-600' },
    { label: 'Meu plano', href: '/billing', icon: CreditCard, bg: 'bg-rose-600' },
  ]

  return (
    <div className="p-4 md:p-6 space-y-6 animate-in fade-in duration-500">
      {/* Cabeçalho */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <Stethoscope className="size-6 text-teal-600" />
            Olá{fullName ? `, ${fullName.split(' ')[0]}` : ''}! 👋
          </h1>
          <p className="text-muted-foreground">Aqui está o panorama da sua clínica.
            <Badge variant="secondary" className="ml-2 capitalize">Plano {planSlug}</Badge>
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild className="bg-teal-600 hover:bg-teal-700"><Link href="/appointments"><Plus className="size-4 mr-2" /> Novo agendamento</Link></Button>
          <Button asChild variant="outline"><Link href="/assistant"><Search className="size-4 mr-2" /> Assistente IA</Link></Button>
        </div>
      </div>

      {/* Atalhos rápidos */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
        {shortcuts.map((s) => (
          <Link key={s.label} href={s.href} className="group flex flex-col items-center gap-2 rounded-xl border bg-card p-3 text-center transition-all hover:shadow-md hover:-translate-y-0.5 active:scale-95">
            <div className={`flex size-10 items-center justify-center rounded-full text-white ${s.bg} transition-transform group-hover:scale-110`}><s.icon className="size-5" /></div>
            <span className="text-[11px] md:text-xs font-medium leading-tight">{s.label}</span>
          </Link>
        ))}
      </div>

      {/* KPIs */}
      <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Link key={stat.title} href={stat.href}>
            <Card className="transition-all hover:shadow-md cursor-pointer group h-full">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                <div className={`flex size-9 items-center justify-center rounded-lg ${stat.bg} transition-transform group-hover:scale-110`}><stat.icon className={`size-4 ${stat.color}`} /></div>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className={`text-3xl font-bold ${stat.color}`}>{stat.value}</div>
                <div className="flex items-center text-xs text-muted-foreground group-hover:text-foreground transition-colors"><span>{stat.action}</span><ChevronRight className="size-3 ml-1 transition-transform group-hover:translate-x-0.5" /></div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Gráficos */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2"><CardTitle className="flex items-center gap-2 text-base"><TrendingUp className="size-4 text-teal-600" /> Atendimentos nos últimos 6 meses</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={monthly} margin={{ left: -20, right: 8, top: 8 }}>
                <defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#0d9488" stopOpacity={0.35} /><stop offset="95%" stopColor="#0d9488" stopOpacity={0} /></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
                <XAxis dataKey="mes" tickLine={false} axisLine={false} fontSize={12} />
                <YAxis tickLine={false} axisLine={false} fontSize={12} allowDecimals={false} />
                <RTooltip contentStyle={{ borderRadius: 12, border: '1px solid hsl(var(--border))', fontSize: 13 }} />
                <Area type="monotone" dataKey="atendimentos" stroke="#0d9488" strokeWidth={2.5} fill="url(#g1)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-base">Pets por espécie</CardTitle></CardHeader>
          <CardContent>
            {bySpecies.length === 0 ? <p className="text-sm text-muted-foreground py-10 text-center">Cadastre pets para ver o gráfico.</p> : (
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie data={bySpecies} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={85} paddingAngle={3}>
                    {bySpecies.map((_, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
                  </Pie>
                  <RTooltip contentStyle={{ borderRadius: 12, fontSize: 13 }} />
                </PieChart>
              </ResponsiveContainer>
            )}
            <div className="flex flex-wrap gap-2 justify-center mt-2">
              {bySpecies.map((s, i) => <span key={s.name} className="flex items-center gap-1 text-xs"><span className="size-2.5 rounded-full" style={{ background: CHART_COLORS[i % CHART_COLORS.length] }} />{s.name} ({s.value})</span>)}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-base">Atendimentos por tipo</CardTitle></CardHeader>
          <CardContent>
            {byType.length === 0 ? <p className="text-sm text-muted-foreground py-10 text-center">Sem dados ainda.</p> : (
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={byType} margin={{ left: -20, right: 8 }}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis dataKey="tipo" tickLine={false} axisLine={false} fontSize={11} interval={0} angle={-15} textAnchor="end" height={50} />
                  <YAxis tickLine={false} axisLine={false} fontSize={12} allowDecimals={false} />
                  <RTooltip contentStyle={{ borderRadius: 12, fontSize: 13 }} />
                  <Bar dataKey="total" fill="#0ea5e9" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        {/* Próximos atendimentos */}
        <Card>
          <CardHeader className="pb-2"><div className="flex items-center justify-between"><CardTitle className="flex items-center gap-2 text-base"><Calendar className="size-4 text-teal-600" /> Próximos</CardTitle><Button asChild variant="ghost" size="sm" className="text-xs"><Link href="/appointments">Ver todos</Link></Button></div></CardHeader>
          <CardContent>
            {upcoming.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-center"><CheckCircle className="size-10 text-muted-foreground/40 mb-2" /><p className="text-sm text-muted-foreground">Tudo em dia por aqui</p></div>
            ) : (
              <div className="space-y-2">
                {upcoming.slice(0, 4).map((a) => {
                  const pet = pets.find((p) => p.id === a.petId)
                  return (
                    <Link key={a.id} href="/appointments" className="flex items-center justify-between gap-3 rounded-lg border p-2.5 transition-all hover:shadow-sm hover:border-teal-500/30">
                      <div className="flex items-center gap-3 min-w-0">
                        {pet ? <PetAvatar pet={pet} size={36} /> : <div className="flex size-9 items-center justify-center rounded-full bg-muted"><PawPrint className="size-4" /></div>}
                        <div className="min-w-0"><p className="font-medium text-sm truncate">{pet?.name || 'Pet'}</p><p className="text-xs text-muted-foreground">{new Date(a.date).toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric', month: 'short' })} {a.time}</p></div>
                      </div>
                      <Badge variant="outline" className="shrink-0 text-xs">{TYPE_LABEL[a.type] || a.type}</Badge>
                    </Link>
                  )
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Pacientes recentes */}
        <Card>
          <CardHeader className="pb-2"><div className="flex items-center justify-between"><CardTitle className="flex items-center gap-2 text-base"><PawPrint className="size-4 text-teal-600" /> Pets recentes</CardTitle><Button asChild variant="ghost" size="sm" className="text-xs"><Link href="/pets">Ver todos</Link></Button></div></CardHeader>
          <CardContent>
            {pets.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-center"><AlertCircle className="size-10 text-muted-foreground/40 mb-2" /><p className="text-sm text-muted-foreground">Nenhum pet cadastrado</p></div>
            ) : (
              <div className="space-y-2">
                {pets.slice(0, 4).map((pet) => {
                  const owner = owners.find((o) => o.id === pet.ownerId)
                  return (
                    <Link key={pet.id} href={`/pets/${pet.id}`} className="flex items-center gap-3 rounded-lg border p-2.5 transition-colors hover:bg-muted/50">
                      <PetAvatar pet={pet} size={36} />
                      <div className="flex-1 min-w-0"><p className="font-medium text-sm truncate">{pet.name}</p><p className="text-xs text-muted-foreground truncate">{pet.breed || SPECIES_LABEL[pet.species]} · {owner ? `${owner.firstName}` : 'Sem tutor'}</p></div>
                      <Badge variant="outline" className="shrink-0 text-xs">{SPECIES_LABEL[pet.species] || pet.species}</Badge>
                    </Link>
                  )
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {!isPro && (
        <Card className="border-teal-600/30 bg-gradient-to-br from-teal-50 to-transparent dark:from-teal-950/20">
          <CardContent className="flex flex-col sm:flex-row items-center justify-between gap-4 p-6">
            <div className="flex items-center gap-3"><Sparkles className="size-8 text-teal-600 shrink-0" /><div><p className="font-semibold">Libere relatórios, perfis de acesso e suporte prioritário</p><p className="text-sm text-muted-foreground">Faça upgrade para o plano Pro e leve sua clínica ao próximo nível.</p></div></div>
            <Button asChild className="bg-teal-600 hover:bg-teal-700 shrink-0"><Link href="/billing">Ver planos</Link></Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
