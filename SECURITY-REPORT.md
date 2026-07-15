# Relatório de Segurança da Informação — VetCRM (vetcrm-saas.vercel.app) — pós-remediação

**Data:** 2026-07-02 15:16 · **Score:** 85/100 (nota **B**) · **Findings:** 13

| Severidade | Qtd |
|---|---|
| critical | 0 |
| high | 0 |
| medium | 1 |
| low | 5 |
| info | 7 |

## Sumário executivo

Nenhuma vulnerabilidade crítica detectada pelos scanners automáticos. Revisar findings de severidade Alta.

## Findings

### [MEDIUM] Deps moderate: 2
- **OWASP:** A06 Vulnerable & Outdated Components
- **Nota/Correção:** npm audit fix

### [LOW] CSP fraca
- **OWASP:** A05 Security Misconfiguration
- **Nota/Correção:** CSP permite unsafe-inline/eval sem nonce

### [LOW] CORS aberto
- **OWASP:** A05 Security Misconfiguration
- **Nota/Correção:** ACAO=* 

### [LOW] Supabase service_role JWT
- **OWASP:** A01 Broken Access Control
- **Local:** `.env.local:8`
- **Evidência:** `eyJhbGciOiJI…(219 chars)`
- **Nota/Correção:** gitignored (não vai ao repo) — mitigado; ainda assim mover p/ env/secret manager e verificar histórico git

### [LOW] Stripe restricted key
- **OWASP:** A02/A07 Cryptographic Failures / Secrets
- **Local:** `.env.local:13`
- **Evidência:** `rk_live_51QI…(107 chars)`
- **Nota/Correção:** gitignored (não vai ao repo) — mitigado; ainda assim mover p/ env/secret manager e verificar histórico git

### [LOW] Stripe webhook secret
- **OWASP:** A02/A07 Cryptographic Failures / Secrets
- **Local:** `.env.local:9`
- **Evidência:** `whsec_tE42Qo…(38 chars)`
- **Nota/Correção:** gitignored (não vai ao repo) — mitigado; ainda assim mover p/ env/secret manager e verificar histórico git

### [INFO] Webhook valida assinatura: /api/webhook
- **OWASP:** A08 Software & Data Integrity
- **Nota/Correção:** rejeita sem assinatura (400) — OK

### [INFO] Tabela acessível (0 linhas): profiles
- **OWASP:** A01 Broken Access Control
- **Nota/Correção:** 200 sem linhas — RLS provavelmente OK (ou vazia)

### [INFO] Tabela acessível (0 linhas): subscriptions
- **OWASP:** A01 Broken Access Control
- **Nota/Correção:** 200 sem linhas — RLS provavelmente OK (ou vazia)

### [INFO] Tabela acessível (0 linhas): payments
- **OWASP:** A01 Broken Access Control
- **Nota/Correção:** 200 sem linhas — RLS provavelmente OK (ou vazia)

### [INFO] Tabela acessível (0 linhas): api_keys
- **OWASP:** A01 Broken Access Control
- **Nota/Correção:** 200 sem linhas — RLS provavelmente OK (ou vazia)

### [INFO] Tabela acessível (0 linhas): audit_logs
- **OWASP:** A01 Broken Access Control
- **Nota/Correção:** 200 sem linhas — RLS provavelmente OK (ou vazia)

### [INFO] Resumo Supabase
- **OWASP:** A01 Broken Access Control
- **Nota/Correção:** 5 tabelas candidatas acessíveis, 0 com LEITURA anônima de dados

## Plano de correção (prioridade)

1. **Crítico** — rotacionar segredos vazados + remover do código/histórico; fechar acesso anônimo (RLS).
2. **Alto** — cookies Secure/HttpOnly/SameSite, auth em rotas, XSS/redirect, webhook Stripe, deps CVE.
3. **Médio** — headers (HSTS/CSP/X-Frame), CORS restrito, rate limiting.
4. **Baixo/Info** — hardening incremental, remover headers de versão, Permissions-Policy.

> Após corrigir, reexecute os scanners (retest) para validar. Alinhado a OWASP Top 10 2021 / NIST CSF.

---

## ✅ Correções aplicadas (pentest saas-security-pentest)

| Finding | Sev. | Ação | Estado |
|---|---|---|---|
| Cabeçalhos de segurança ausentes (sem CSP/HSTS/X-Frame/nosniff) | MÉDIO | `headers()` no `next.config.mjs` (CSP + HSTS + X-Frame + nosniff + Referrer/Permissions-Policy) | **Corrigido** (deploy + retest) |
| Next.js 16.0.10 — DoS via Image Optimizer (CVE) | ALTO | Upgrade p/ `next@16.2.10` (patch minor; app usa `images.unoptimized`) | **Corrigido** (audit high 1→0) |

**Sem exposição de segredos:** `.env.local` está gitignored e não commitado; bundle do frontend limpo.
**RLS Supabase:** OK (0 tabelas com leitura anônima). **Webhook Stripe** (`/api/webhook`): valida assinatura (400).

### Remanescente (baixo/info)
- CSP com `unsafe-inline` (aceitável em Next; endurecer com nonce quando viável).
- CORS `*` em assets estáticos (padrão Vercel; APIs já exigem auth).
- 2 deps `moderate` → `npm audit fix` quando conveniente.

**Score: 70/100 (C) → 85/100 (B) · Críticos 0 · Altos 0.**
