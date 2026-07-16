import Link from "next/link"
import { CalendarCheck, FileText, PawPrint, Users, ShieldCheck, Lock } from "lucide-react"

export default function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container px-4 py-10 md:px-6">
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <PawPrint className="size-5" />
              </div>
              <div>
                <span className="block text-lg font-bold">VetCRM</span>
                <span className="block text-xs text-muted-foreground">SaaS para clinicas veterinarias</span>
              </div>
            </Link>
            <p className="max-w-sm text-sm text-muted-foreground">
              Centralize pacientes, tutores, agenda, historico clinico e atendimento inteligente em um painel simples para a rotina da sua clinica.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold">Sistema</h3>
            <nav className="flex flex-col gap-2 text-sm text-muted-foreground">
              <Link href="/dashboard" className="hover:text-primary">Dashboard</Link>
              <Link href="/pets" className="hover:text-primary">Pets</Link>
              <Link href="/owners" className="hover:text-primary">Tutores</Link>
              <Link href="/appointments" className="hover:text-primary">Agenda</Link>
            </nav>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold">Recursos</h3>
            <nav className="flex flex-col gap-2 text-sm text-muted-foreground">
              <Link href="/medical-records" className="hover:text-primary">Prontuarios</Link>
              <Link href="/assistant" className="hover:text-primary">Assistente IA</Link>
              <Link href="/settings" className="hover:text-primary">Configuracoes</Link>
              <Link href="/contact" className="hover:text-primary">Contato</Link>
            </nav>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold">Operacao</h3>
            <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-2"><Users className="size-4" /> Tutores</span>
              <span className="flex items-center gap-2"><PawPrint className="size-4" /> Pets</span>
              <span className="flex items-center gap-2"><CalendarCheck className="size-4" /> Agenda</span>
              <span className="flex items-center gap-2"><FileText className="size-4" /> Historico</span>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t pt-6 text-xs text-muted-foreground sm:flex-row">
          <span>&copy; {new Date().getFullYear()} VetCRM · Desenvolvido por Estevam Souza. Todos os direitos reservados.</span>
          <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <Link href="/termos" className="hover:text-primary">Termos de Uso</Link>
            <Link href="/privacidade" className="hover:text-primary">Privacidade</Link>
            <span className="inline-flex items-center gap-1 text-emerald-600"><ShieldCheck className="size-3.5" /> SSL Secured</span>
            <span className="inline-flex items-center gap-1"><Lock className="size-3.5" /> LGPD Compliant</span>
          </nav>
        </div>
      </div>
    </footer>
  )
}
