"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { AlertCircle, CheckCircle2, Save } from "lucide-react";
import { saveBrandSettings, type BrandResult } from "@/app/admin/marca/actions";
import type { BrandSettings } from "@/lib/brand-settings";

const SIZES: { name: keyof BrandSettings; label: string; hint: string }[] = [
  { name: "logo_site_px", label: "Logo do site", hint: "Cabeçalho do site (px)" },
  { name: "logo_login_px", label: "Logo do login/registro", hint: "Tela de autenticação (px)" },
  { name: "logo_dashboard_px", label: "Logo do dashboard", hint: "Painel do usuário (px)" },
  { name: "logo_admin_px", label: "Logo do painel admin", hint: "Área administrativa (px)" },
  { name: "logo_stripe_px", label: "Logo dos produtos Stripe", hint: "Imagem nos produtos (px)" },
  { name: "favicon_px", label: "Favicon", hint: "Ícone ao lado da URL (px)" },
];
const INFO: { name: keyof BrandSettings; label: string; type?: string }[] = [
  { name: "company_name", label: "Nome da empresa" },
  { name: "company_email", label: "E-mail de contato", type: "email" },
  { name: "company_phone", label: "Telefone" },
  { name: "company_cnpj", label: "CNPJ" },
  { name: "company_address", label: "Endereço" },
];

function SubmitBtn() {
  const { pending } = useFormStatus();
  return (<button type="submit" disabled={pending} className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"><Save className="h-4 w-4" /> {pending ? "Salvando..." : "Salvar identidade visual"}</button>);
}

export function BrandSettingsForm({ settings }: { settings: BrandSettings }) {
  const [state, action] = useActionState<BrandResult, FormData>(saveBrandSettings, {});
  return (
    <form action={action} className="space-y-8">
      <section>
        <h2 className="mb-3 text-sm font-semibold">Tamanhos das logos e favicon</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SIZES.map((s) => (
            <label key={s.name} className="block">
              <span className="text-sm font-medium">{s.label}</span>
              <span className="mt-0.5 block text-xs text-muted-foreground">{s.hint}</span>
              <input type="number" name={s.name} min={16} max={512} defaultValue={Number(settings[s.name] ?? 40)} className="mt-1.5 w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:border-primary" />
            </label>
          ))}
        </div>
      </section>
      <section>
        <h2 className="mb-3 text-sm font-semibold">Informações institucionais</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {INFO.map((f) => (
            <label key={f.name} className="block">
              <span className="text-sm font-medium">{f.label}</span>
              <input type={f.type ?? "text"} name={f.name} defaultValue={(settings[f.name] as string) ?? ""} className="mt-1.5 w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:border-primary" />
            </label>
          ))}
        </div>
      </section>
      {state.error && <p className="flex items-center gap-2 text-sm text-red-500"><AlertCircle className="h-4 w-4" /> {state.error}</p>}
      {state.success && <p className="flex items-center gap-2 text-sm text-emerald-500"><CheckCircle2 className="h-4 w-4" /> {state.success}</p>}
      <SubmitBtn />
    </form>
  );
}
