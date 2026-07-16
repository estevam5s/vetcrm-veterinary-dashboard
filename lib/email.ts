import "server-only";

// E-mail provider-agnóstico (RESEND_API_KEY ou BREVO_API_KEY). Sem key = no-op;
// a feature ativa sozinha quando a chave for definida no ambiente.
type Mail = { to: string; subject: string; html: string };
const FROM = process.env.EMAIL_FROM || "VetCRM <nao-responder@vetcrm-saas.vercel.app>";
const APP = "VetCRM";

export async function sendEmail({ to, subject, html }: Mail): Promise<boolean> {
  if (!to) return false;
  const resend = process.env.RESEND_API_KEY;
  const brevo = process.env.BREVO_API_KEY;
  try {
    if (resend) {
      const r = await fetch("https://api.resend.com/emails", { method: "POST",
        headers: { Authorization: `Bearer ${resend}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from: FROM, to, subject, html }) });
      return r.ok;
    }
    if (brevo) {
      const m = FROM.match(/^(.*?)\s*<(.+)>$/);
      const sender = m ? { name: m[1].trim() || APP, email: m[2] } : { name: APP, email: FROM };
      const r = await fetch("https://api.brevo.com/v3/smtp/email", { method: "POST",
        headers: { "api-key": brevo, "Content-Type": "application/json", accept: "application/json" },
        body: JSON.stringify({ sender, to: [{ email: to }], subject, htmlContent: html }) });
      return r.ok;
    }
    console.warn(`[email] Sem provedor. Não enviado: "${subject}" -> ${to}`);
    return false;
  } catch (e) { console.error("[email] falha:", e); return false; }
}

// Resolve o e-mail do usuário a partir do stripe_customer_id (subscriptions -> auth).
export async function resolveEmailByCustomer(admin: { from: (t: string) => any; auth: { admin: { getUserById: (id: string) => Promise<any> } } }, customerId: string | null): Promise<string | null> {
  if (!customerId) return null;
  try {
    const { data: sub } = await admin.from("subscriptions").select("user_id").eq("stripe_customer_id", customerId).maybeSingle();
    if (!sub?.user_id) return null;
    const { data } = await admin.auth.admin.getUserById(sub.user_id);
    return data?.user?.email ?? null;
  } catch { return null; }
}

const shell = (title: string, body: string) => `
<div style="font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;max-width:520px;margin:0 auto;padding:24px;color:#0f172a">
  <h1 style="font-size:20px;margin:0 0 12px">${title}</h1>${body}
  <hr style="border:none;border-top:1px solid #e2e8f0;margin:24px 0" />
  <p style="font-size:12px;color:#64748b">${APP} · e-mail automático, não responda.</p>
</div>`;

export const emails = {
  welcome: (name?: string) => ({ subject: `Bem-vindo(a) ao ${APP}!`,
    html: shell(`Bem-vindo(a)${name ? ", " + name : ""}!`, `<p style="color:#334155">Sua conta no ${APP} foi criada com sucesso.</p>`) }),
  cancellation: () => ({ subject: "Sua assinatura foi cancelada",
    html: shell("Assinatura cancelada", `<p style="color:#334155">Confirmamos o cancelamento da sua assinatura no ${APP}. Você continua no plano gratuito.</p>`) }),
  dunning: () => ({ subject: "Não conseguimos processar seu pagamento",
    html: shell("Falha no pagamento", `<p style="color:#334155">Tivemos um problema ao processar o pagamento da sua assinatura no ${APP}. Atualize seu método de pagamento para manter o acesso.</p>`) }),
};
