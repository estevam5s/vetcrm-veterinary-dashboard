import Link from "next/link";

export const metadata = { title: "Termos de Uso" };

export default function LegalPage() {
  return (
    <main style={{ maxWidth: "48rem", margin: "0 auto", padding: "64px 24px" }}>
      <Link href="/" style={{ color: "#16a34a", fontSize: 14 }}>&larr; Voltar ao início</Link>
      <h1 style={{ fontSize: "1.875rem", fontWeight: 700, marginTop: 24 }}>Termos de Uso</h1>
      <p style={{ color: "#9aa3b0", fontSize: 14, marginTop: 8 }}>Termos de Uso do VetCRM.</p>
      <div style={{ marginTop: 40, display: "flex", flexDirection: "column", gap: 28 }}>
        <section key={0}>
          <h2 style={{ fontSize: "1.125rem", fontWeight: 600, marginTop: 0 }}>1. Aceitação dos termos</h2>
          <p style={{ marginTop: 8, lineHeight: 1.7, color: "#c7cdd6" }}>Ao acessar e utilizar VetCRM, você concorda com estes Termos de Uso e com a Política de Privacidade. Caso não concorde, não utilize a plataforma.</p>
        </section>
        <section key={1}>
          <h2 style={{ fontSize: "1.125rem", fontWeight: 600, marginTop: 0 }}>2. Descrição do serviço</h2>
          <p style={{ marginTop: 8, lineHeight: 1.7, color: "#c7cdd6" }}>VetCRM oferece funcionalidades de gestão para clínicas veterinárias: prontuário, agenda, tutores e financeiro. Podemos atualizar, adicionar ou descontinuar recursos a qualquer momento.</p>
        </section>
        <section key={2}>
          <h2 style={{ fontSize: "1.125rem", fontWeight: 600, marginTop: 0 }}>3. Cadastro e conta</h2>
          <p style={{ marginTop: 8, lineHeight: 1.7, color: "#c7cdd6" }}>Você é responsável pelas informações do cadastro e por manter a confidencialidade das credenciais. Notifique-nos sobre qualquer uso não autorizado.</p>
        </section>
        <section key={3}>
          <h2 style={{ fontSize: "1.125rem", fontWeight: 600, marginTop: 0 }}>4. Uso adequado</h2>
          <p style={{ marginTop: 8, lineHeight: 1.7, color: "#c7cdd6" }}>É proibido utilizar a plataforma para fins ilícitos, violar direitos de terceiros ou comprometer a segurança e a disponibilidade do serviço.</p>
        </section>
        <section key={4}>
          <h2 style={{ fontSize: "1.125rem", fontWeight: 600, marginTop: 0 }}>5. Planos e pagamentos</h2>
          <p style={{ marginTop: 8, lineHeight: 1.7, color: "#c7cdd6" }}>Alguns recursos podem exigir assinatura. Valores, ciclos de cobrança e cancelamento são informados na contratação e podem mudar mediante aviso.</p>
        </section>
        <section key={5}>
          <h2 style={{ fontSize: "1.125rem", fontWeight: 600, marginTop: 0 }}>6. Limitação de responsabilidade</h2>
          <p style={{ marginTop: 8, lineHeight: 1.7, color: "#c7cdd6" }}>O serviço é fornecido “no estado em que se encontra”. Não nos responsabilizamos por perdas indiretas ou indisponibilidades fora do nosso controle razoável.</p>
        </section>
        <section key={6}>
          <h2 style={{ fontSize: "1.125rem", fontWeight: 600, marginTop: 0 }}>7. Alterações</h2>
          <p style={{ marginTop: 8, lineHeight: 1.7, color: "#c7cdd6" }}>Podemos alterar estes Termos periodicamente; mudanças relevantes serão comunicadas na plataforma. O uso continuado implica concordância.</p>
        </section>
      </div>
      <p style={{ marginTop: 40, fontSize: 13, color: "#9aa3b0" }}>Conexão protegida por SSL. Em conformidade com a LGPD (Lei nº 13.709/2018).</p>
    </main>
  );
}
