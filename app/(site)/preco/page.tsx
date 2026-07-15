import type { Metadata } from 'next'
import { PricingSection, type Plan } from '@/components/ui/pricing'

export const metadata: Metadata = {
  title: 'Preços',
  description: 'Planos do VetCRM: Inicial grátis, Starter, Pro e Enterprise. Anual com 2 meses grátis. Sem limite de armazenamento.',
  alternates: { canonical: '/preco' },
}

const PLANS: Plan[] = [
  { name: 'Inicial', info: 'Comece organizando sua rotina sem custo.', free: true, price: { monthly: 0, yearly: 0 },
    features: [{ text: '1 usuário e 1 unidade' }, { text: 'Até 25 pets e 25 tutores' }, { text: '40 agendamentos/mês' }, { text: 'Assistente IA (20 msg/mês)' }, { text: 'Dashboard e mobile' }],
    btn: { text: 'Criar conta grátis', href: '/register' } },
  { name: 'Starter', info: 'Para consultórios que precisam sair da planilha.', price: { monthly: 129, yearly: 1290 },
    features: [{ text: 'Tudo do Inicial' }, { text: 'Até 3 usuários' }, { text: 'Até 300 pets e tutores' }, { text: 'Prontuário com histórico' }, { text: 'IA (200 msg/mês)' }, { text: 'Exportação CSV' }],
    btn: { text: 'Assinar Starter', href: '/register' } },
  { name: 'Pro', info: 'Para clínicas que querem operar com prontuário, agenda e IA.', highlighted: true, price: { monthly: 249, yearly: 2490 },
    features: [{ text: 'Tudo do Starter' }, { text: 'Até 10 usuários' }, { text: 'Até 2.000 pets e tutores' }, { text: 'Perfis de acesso e auditoria' }, { text: 'Relatórios e templates' }, { text: 'IA (1.000 msg/mês)' }, { text: 'Suporte prioritário' }],
    btn: { text: 'Assinar Pro', href: '/register' } },
  { name: 'Enterprise', info: 'Para redes e hospitais com múltiplas unidades.', price: { monthly: 599, yearly: 5990 },
    features: [{ text: 'Tudo do Pro' }, { text: 'Múltiplas unidades' }, { text: 'Permissões avançadas' }, { text: 'Auditoria detalhada e logs' }, { text: 'Onboarding dedicado' }, { text: 'DPA/LGPD, SSO e API' }],
    btn: { text: 'Falar com especialista', href: '/contact' } },
]

export default function PrecoPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <PricingSection plans={PLANS} heading="Planos que crescem com a sua clínica" description="Comece grátis e faça upgrade quando precisar. No plano anual você ganha 2 meses grátis. Sem limite de armazenamento — pague pelo que faz sentido para a rotina veterinária." />
    </div>
  )
}
