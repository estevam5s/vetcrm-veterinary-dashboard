<div align="center">

<img src="public/brand-logo.png" alt="VetCRM" width="130" />

# VetCRM — Gestão Completa para Clínicas Veterinárias

**Do agendamento ao prontuário: centralize tutores, pets, consultas, histórico clínico e a rotina financeira da sua clínica veterinária em um único painel operacional — com assistente de IA, cobrança recorrente e administração completa.**

O **VetCRM** conecta o site institucional da clínica ao dashboard operacional para que recepção, veterinários e gestão trabalhem sobre a mesma fonte de dados: pacientes rastreáveis, prontuário eletrônico organizado, agenda visível para a equipe e billing recorrente via Stripe — tudo auditável, seguro e pronto para receber clientes pagantes.

🔗 **Produção:** [vetcrm-saas.vercel.app](https://vetcrm-saas.vercel.app)

<br/>

![Next.js](https://img.shields.io/badge/Next.js_15-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Radix UI](https://img.shields.io/badge/Radix_UI-161618?style=for-the-badge&logo=radixui&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white)
![Stripe](https://img.shields.io/badge/Stripe-635BFF?style=for-the-badge&logo=stripe&logoColor=white)
![Vercel](https://img.shields.io/badge/Deploy_Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

</div>

---

## 📑 Sumário

1. [O que é o VetCRM](#-o-que-é-o-vetcrm)
2. [É um SaaS ou Micro-SaaS?](#-é-um-saas-ou-micro-saas)
3. [Para quem serve](#-para-quem-serve)
4. [Funcionalidades — Site público](#-funcionalidades--site-público)
5. [Funcionalidades — Dashboard operacional](#-funcionalidades--dashboard-operacional)
6. [Assistente de IA](#-assistente-de-ia)
7. [Planos e billing (Stripe)](#-planos-e-billing-stripe)
8. [Administração](#-administração)
9. [Arquitetura](#-arquitetura)
10. [Stack tecnológica](#-stack-tecnológica)
11. [Estrutura de pastas](#-estrutura-de-pastas)
12. [Modelo de dados](#-modelo-de-dados-supabase)
13. [Rotas da aplicação](#-rotas-da-aplicação)
14. [Variáveis de ambiente](#-variáveis-de-ambiente)
15. [Como rodar localmente](#-como-rodar-localmente)
16. [Deploy](#-deploy)
17. [Scripts](#-scripts)
18. [Segurança](#-segurança)
19. [Roadmap](#-roadmap)
20. [Licença](#-licença)

---

## 🎯 O que é o VetCRM

O **VetCRM** é um sistema de gestão (CRM) construído especificamente para **clínicas e consultórios veterinários**. Ele resolve a dor real de operar uma clínica com informação espalhada em cadernos, planilhas e mensagens: centraliza **tutores (donos), pets, agendamentos, prontuário eletrônico e financeiro** em uma plataforma única, com controle de acesso, auditoria e cobrança de assinatura embutida.

É um produto SaaS de verdade — não uma demo: tem site institucional público, fluxo de cadastro/login com 2FA, planos pagos recorrentes via Stripe, painel administrativo e observabilidade. Cada clínica é um cliente pagante com seus próprios dados isolados por RLS no Supabase.

## 💠 É um SaaS ou Micro-SaaS?

**SaaS vertical (nicho veterinário).** Diferente de um micro-SaaS de função única, o VetCRM cobre o ciclo operacional completo de uma clínica: recepção → agenda → atendimento → prontuário → cobrança → relatórios. É multi-tenant (cada conta/clínica isolada), com planos escalonados por porte da operação.

## 👥 Para quem serve

- **Consultórios individuais** — 1 veterinário que precisa organizar pacientes e histórico.
- **Clínicas** — equipes com recepção + vários veterinários compartilhando a agenda.
- **Redes** — múltiplas unidades com papéis, permissões e auditoria (plano Enterprise).

## 🌐 Funcionalidades — Site público

- **Landing institucional** apresentando a proposta (pacientes rastreáveis, histórico organizado, rotina da equipe visível).
- **Página de preços** (`/preco`) com os planos e ciclos mensal/anual.
- **Loja / e-commerce** (`/shop`, `/category/[slug]`, `/cart`, `/checkout`) para produtos e itens da clínica.
- **Institucionais**: sobre (`/about`), changelog (`/changelog`), contato (`/contact`).
- **Autenticação**: cadastro (`/register`), login (`/login`), recuperação de senha (`/forgot-password`) e **2FA** via gateway externo.

## 🩺 Funcionalidades — Dashboard operacional

- **Dashboard** com indicadores da operação.
- **Pets** (`/pets`, `/pets/[id]`) — cadastro completo do paciente, ficha e histórico.
- **Tutores / Owners** (`/owners`, `/owners/[id]`) — donos, contatos e vínculo com os pets.
- **Agendamentos** (`/appointments`) — agenda da equipe, status e acompanhamento.
- **Prontuário eletrônico** (`/medical-records`) — registros clínicos completos e auditáveis.
- **Assistente de IA** (`/assistant`) — consultas em linguagem natural sobre a operação.
- **Conta e configurações** (`/account`, `/settings`, `/2fa`) — perfil, segurança e preferências.
- **Plano e billing** (`/plan`, `/billing`) — assinatura, ciclo e portal de cobrança.
- **Onboarding** (`/onboarding`) — primeira configuração guiada.
- **Suporte** (`/support`) — canal de mensagens de suporte.

## 🤖 Assistente de IA

O VetCRM embarca um assistente (rota `/assistant` + API `/api/chat`) construído com o **AI SDK** (`@ai-sdk/react`), configurável em `vet_agent_settings`. Ele responde perguntas sobre pacientes, histórico e rotina, acelerando a recepção e o atendimento.

## 💳 Planos e billing (Stripe)

Assinatura recorrente com **período de teste** (`TRIAL_DAYS`) e três planos (mensal/anual):

| Plano | Mensal | Foco |
|---|---|---|
| **Starter** | R$ 129/mês | Consultórios: até 3 usuários e 500 pets, prontuário e financeiro básico |
| **Pro** | R$ 249/mês | Clínicas: até 10 usuários, pets ilimitados, relatórios avançados, API |
| **Enterprise** | R$ 599/mês | Redes: usuários ilimitados, papéis/permissões, auditoria e suporte dedicado |

Fluxo: `POST /api/checkout` cria a sessão Stripe Checkout → `POST /api/webhook` (assinado com `STRIPE_WEBHOOK_SECRET`) sincroniza a assinatura no Supabase → `/api/portal` abre o portal de cobrança do cliente. Status e limites são lidos em `/api/subscription`.

## 🛠️ Administração

Painel `/admin/[[...slug]]` (catch-all) restrito ao `NEXT_PUBLIC_ADMIN_EMAIL`, com visão de clientes, finanças (`saas_finance`), ofertas (`saas_offers`), produtos (`saas_products`), SEO (`seo_settings`), monitoramento (`monitoring_checks`), mensagens de suporte, logs de auditoria (`audit_logs`) e chaves de API (`api_keys`).

## 🏗️ Arquitetura

```
Navegador ──▶ Next.js App Router (SSR/RSC + Client Components)
                 │
                 ├─ Supabase (Postgres + Auth + RLS + Storage)
                 ├─ Stripe (Checkout, Billing Portal, Webhooks)
                 ├─ AI SDK (assistente /api/chat)
                 └─ Gateway 2FA externo (NEXT_PUBLIC_TFA_GATEWAY)
```

- **Front + Back**: Next.js (App Router) com Server Actions e Route Handlers (`app/api/*`).
- **Dados/Auth**: Supabase Postgres com Row Level Security; `SUPABASE_SERVICE_ROLE` só no servidor.
- **Pagamentos**: Stripe com webhooks idempotentes que gravam `payments` e o status da assinatura em `profiles`.

## 🧰 Stack tecnológica

- **Next.js 15** (App Router, RSC) · **React 19** · **TypeScript**
- **Tailwind CSS** + **Radix UI** (design system acessível: dialog, dropdown, tabs, tooltip…)
- **Supabase** (Postgres, Auth, RLS, Storage)
- **Stripe** (assinaturas, portal, webhooks)
- **AI SDK** (`@ai-sdk/react`) para o assistente
- **React Hook Form** + Zod (`@hookform/resolvers`) nos formulários
- **Vercel** para deploy

## 📁 Estrutura de pastas

```
sistema/
├── app/                    # App Router
│   ├── (site)/             # site público (landing, preço, shop, checkout, about…)
│   ├── (auth)/             # login, register
│   ├── api/                # webhook, checkout, portal, subscription, chat, track, admin
│   ├── pets/ owners/ appointments/ medical-records/
│   ├── assistant/ dashboard/ billing/ plan/ account/ settings/ 2fa/ onboarding/ support/
│   └── admin/[[...slug]]/  # painel administrativo
├── components/             # UI (Radix) e componentes de domínio
├── data/                   # dados estáticos/seed
├── hooks/                  # hooks reutilizáveis
├── lib/                    # supabase, stripe, saas helpers
├── public/                 # assets (brand-logo.png, icon.png)
├── styles/                 # estilos globais
└── supabase/               # migrations/SQL
```

## 🗃️ Modelo de dados (Supabase)

| Tabela | Papel |
|---|---|
| `vet_owners` | tutores (donos) — contato e dados |
| `vet_pets` | pacientes — espécie, raça, vínculo com owner |
| `vet_appointments` | agendamentos — data, status, responsável |
| `vet_medical_records` | prontuário eletrônico |
| `vet_agent_settings` | configuração do assistente de IA |
| `profiles` | usuário + plano + `stripe_customer_id` |
| `payments` | histórico de cobranças (webhook) |
| `saas_products` / `saas_offers` / `saas_finance` | catálogo, ofertas e finanças |
| `support_messages` | mensagens de suporte |
| `audit_logs` / `login_attempts` / `signup_log` | auditoria e segurança |
| `api_keys` | chaves de API por conta |
| `monitoring_checks` / `visitor_events` / `seo_settings` | observabilidade, analytics e SEO |

> Todas as tabelas de dados de clínica são protegidas por **RLS**; o acesso privilegiado usa `SUPABASE_SERVICE_ROLE` apenas em rotas de servidor.

## 🧭 Rotas da aplicação

- **Site**: `/`, `/about`, `/preco`, `/changelog`, `/contact`, `/shop`, `/category/[slug]`, `/cart`, `/checkout`, `/checkout/review`, `/checkout/success`
- **Auth**: `/login`, `/register`, `/forgot-password`, `/2fa`
- **App**: `/dashboard`, `/pets`, `/pets/[id]`, `/owners`, `/owners/[id]`, `/appointments`, `/medical-records`, `/assistant`, `/account`, `/settings`, `/plan`, `/billing`, `/onboarding`, `/support`
- **Admin**: `/admin/[[...slug]]`
- **API**: `/api/webhook`, `/api/checkout`, `/api/portal`, `/api/subscription`, `/api/chat`, `/api/track`, `/api/admin`, `/api/signup-check`

## 🔐 Variáveis de ambiente

```env
# App
NEXT_PUBLIC_APP_NAME=VetCRM
APP_NAME=VetCRM
NEXT_PUBLIC_SITE_URL=https://vetcrm-saas.vercel.app
NEXT_PUBLIC_ADMIN_EMAIL=admin@exemplo.com
TRIAL_DAYS=7

# Supabase
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_URL=...
SUPABASE_SERVICE_ROLE=...

# Stripe
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Segurança / anti-abuso
NEXT_PUBLIC_TFA_GATEWAY=...
SIGNUP_MAX_PER_IP=...
SIGNUP_WINDOW_DAYS=...
```

## ▶️ Como rodar localmente

```bash
# 1. dependências
npm install

# 2. variáveis de ambiente
cp .env.example .env.local   # e preencha (Supabase, Stripe, etc.)

# 3. banco: aplique as migrations em supabase/ no seu projeto Supabase

# 4. desenvolvimento
npm run dev                  # http://localhost:3000

# (opcional) webhooks Stripe locais
stripe listen --forward-to localhost:3000/api/webhook
```

## 🚀 Deploy

Deploy na **Vercel** (`npm run build`). Configure as variáveis de ambiente no projeto, aponte o **webhook da Stripe** para `https://<seu-domínio>/api/webhook` e adicione a URL de produção às **Redirect URLs** do Supabase Auth.

## 📜 Scripts

| Script | Ação |
|---|---|
| `npm run dev` | ambiente de desenvolvimento |
| `npm run build` | build de produção |
| `npm run start` | sobe o build |
| `npm run lint` | ESLint |

## 🛡️ Segurança

- **RLS** em todas as tabelas de dados por conta/clínica.
- **2FA** no login via gateway dedicado.
- **Anti-abuso** no cadastro (`SIGNUP_MAX_PER_IP` / `SIGNUP_WINDOW_DAYS`) e `login_attempts`.
- **Webhooks Stripe assinados** (`STRIPE_WEBHOOK_SECRET`) e `service_role` restrito ao servidor.
- **Auditoria** completa (`audit_logs`) e chaves de API por conta (`api_keys`).

## 🗺️ Roadmap

- Lembretes automáticos de consulta (e-mail/WhatsApp)
- Módulo financeiro avançado e DRE por unidade
- App móvel para veterinários em campo
- Integrações (laboratórios, meios de pagamento locais)

## 📄 Licença

Projeto proprietário. Todos os direitos reservados ao autor.

---

<div align="center">
Feito com ❤ para clínicas veterinárias · <a href="https://vetcrm-saas.vercel.app">vetcrm-saas.vercel.app</a>
</div>
