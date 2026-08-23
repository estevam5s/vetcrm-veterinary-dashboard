// Validação do Cloudflare Turnstile (anti-bot) no servidor.
// Secret vive só em env var (TURNSTILE_SECRET_KEY), nunca no bundle.
// Sem config → não bloqueia. Configurado + token ausente/inválido → bloqueia.
// Erro de rede na verificação → não bloqueia (fail-open p/ não derrubar login legítimo).
export async function verifyTurnstile(token: string, ip?: string | null): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;
  try {
    const body = new URLSearchParams({ secret, response: token });
    if (ip) body.set("remoteip", ip);
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
      signal: AbortSignal.timeout(4000),
    });
    const d = (await r.json()) as { success?: boolean };
    return Boolean(d.success);
  } catch {
    return true;
  }
}
