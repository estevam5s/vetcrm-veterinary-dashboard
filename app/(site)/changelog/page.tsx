import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Changelog',
  description: 'Novidades e atualizações do VetCRM.',
  alternates: { canonical: '/changelog' },
}

const ENTRIES = [
  { date: '19/06/2026', tag: 'SaaS', title: 'VetCRM agora é um SaaS completo', items: ['Autenticação real e planos (Inicial, Starter, Pro, Enterprise)', 'Cobrança via Stripe com 7 dias de teste e reembolso', 'Painel de assinatura: upgrade, downgrade, cancelamento e feedback', 'Suporte com atendimento prioritário no Pro', 'Painel administrativo completo (18 módulos)'] },
  { date: '18/06/2026', tag: 'App', title: 'Assistente de IA e prontuários', items: ['Assistente de IA com contexto da clínica', 'Prontuário por pet com histórico e tipos de registro', 'Agenda com status de atendimento e filtros'] },
  { date: '17/06/2026', tag: 'Base', title: 'Pets, tutores e dashboard', items: ['Cadastro de pets e tutores com vínculo', 'Dashboard operacional', 'Site institucional responsivo'] },
]

export default function ChangelogPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold">Changelog</h1>
        <p className="text-muted-foreground mt-2">Acompanhe a evolução do VetCRM.</p>
      </div>
      <div className="space-y-8">
        {ENTRIES.map((e) => (
          <div key={e.date} className="relative border-l-2 border-teal-600/30 pl-6">
            <div className="absolute -left-[7px] top-1.5 size-3 rounded-full bg-teal-600" />
            <div className="flex items-center gap-3 mb-1">
              <span className="text-xs font-mono text-muted-foreground">{e.date}</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-teal-600/10 text-teal-700 font-medium">{e.tag}</span>
            </div>
            <h2 className="text-lg font-semibold">{e.title}</h2>
            <ul className="mt-2 space-y-1 text-sm text-muted-foreground list-disc pl-4">
              {e.items.map((it) => <li key={it}>{it}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
