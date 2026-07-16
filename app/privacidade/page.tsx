import Link from "next/link";

export const metadata = { title: "Política de Privacidade" };

export default function LegalPage() {
  return (
    <main style={{ maxWidth: "48rem", margin: "0 auto", padding: "64px 24px" }}>
      <Link href="/" style={{ color: "#16a34a", fontSize: 14 }}>&larr; Voltar ao início</Link>
      <h1 style={{ fontSize: "1.875rem", fontWeight: 700, marginTop: 24 }}>Política de Privacidade</h1>
      <p style={{ color: "#9aa3b0", fontSize: 14, marginTop: 8 }}>Como o VetCRM trata seus dados.</p>
      <div style={{ marginTop: 40, display: "flex", flexDirection: "column", gap: 28 }}>
        <section key={0}>
          <h2 style={{ fontSize: "1.125rem", fontWeight: 600, marginTop: 0 }}>1. Dados que coletamos</h2>
          <p style={{ marginTop: 8, lineHeight: 1.7, color: "#c7cdd6" }}>Coletamos dados fornecidos por você (cadastro, contato) e dados de uso (páginas acessadas, dispositivo) para operar e melhorar o serviço.</p>
        </section>
        <section key={1}>
          <h2 style={{ fontSize: "1.125rem", fontWeight: 600, marginTop: 0 }}>2. Como usamos</h2>
          <p style={{ marginTop: 8, lineHeight: 1.7, color: "#c7cdd6" }}>Utilizamos os dados para autenticação, prestação do serviço, suporte, segurança e comunicações essenciais, sempre com base legal adequada.</p>
        </section>
        <section key={2}>
          <h2 style={{ fontSize: "1.125rem", fontWeight: 600, marginTop: 0 }}>3. Cookies</h2>
          <p style={{ marginTop: 8, lineHeight: 1.7, color: "#c7cdd6" }}>Usamos cookies essenciais e, com seu consentimento, cookies de análise. Você pode gerenciar as preferências pelo aviso de cookies do site.</p>
        </section>
        <section key={3}>
          <h2 style={{ fontSize: "1.125rem", fontWeight: 600, marginTop: 0 }}>4. Compartilhamento</h2>
          <p style={{ marginTop: 8, lineHeight: 1.7, color: "#c7cdd6" }}>Não vendemos seus dados. Compartilhamos apenas com provedores necessários à operação (ex.: hospedagem, pagamentos), sob contrato e sigilo.</p>
        </section>
        <section key={4}>
          <h2 style={{ fontSize: "1.125rem", fontWeight: 600, marginTop: 0 }}>5. Segurança</h2>
          <p style={{ marginTop: 8, lineHeight: 1.7, color: "#c7cdd6" }}>Adotamos medidas técnicas e organizacionais, incluindo tráfego criptografado (SSL/TLS), para proteger seus dados.</p>
        </section>
        <section key={5}>
          <h2 style={{ fontSize: "1.125rem", fontWeight: 600, marginTop: 0 }}>6. Seus direitos (LGPD)</h2>
          <p style={{ marginTop: 8, lineHeight: 1.7, color: "#c7cdd6" }}>Você pode acessar, corrigir, portar ou excluir seus dados e revogar consentimentos, conforme a LGPD, pelos canais de suporte.</p>
        </section>
        <section key={6}>
          <h2 style={{ fontSize: "1.125rem", fontWeight: 600, marginTop: 0 }}>7. Contato</h2>
          <p style={{ marginTop: 8, lineHeight: 1.7, color: "#c7cdd6" }}>Dúvidas sobre privacidade podem ser encaminhadas pelos canais de suporte da plataforma.</p>
        </section>
      </div>
      <p style={{ marginTop: 40, fontSize: 13, color: "#9aa3b0" }}>Conexão protegida por SSL. Em conformidade com a LGPD (Lei nº 13.709/2018).</p>
    </main>
  );
}
