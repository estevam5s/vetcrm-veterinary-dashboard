"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { createClient } from "@supabase/supabase-js";
import { getUser } from "@/lib/api/helpers";
import { isAdminEmail } from "@/lib/tfa";

export interface BrandResult { error?: string; success?: string; }
const clamp = (v: FormDataEntryValue | null, min: number, max: number, def: number) => {
  const n = Number(v); return Number.isFinite(n) ? Math.min(max, Math.max(min, Math.trunc(n))) : def;
};

export async function saveBrandSettings(_prev: BrandResult, formData: FormData): Promise<BrandResult> {
  const user = await getUser();
  if (!user || !isAdminEmail(user.email)) return { error: "Sem permissão." };
  const patch = {
    id: 1,
    logo_site_px: clamp(formData.get("logo_site_px"), 16, 200, 40),
    logo_login_px: clamp(formData.get("logo_login_px"), 16, 200, 48),
    logo_dashboard_px: clamp(formData.get("logo_dashboard_px"), 16, 200, 36),
    logo_admin_px: clamp(formData.get("logo_admin_px"), 16, 200, 36),
    logo_stripe_px: clamp(formData.get("logo_stripe_px"), 32, 512, 128),
    favicon_px: clamp(formData.get("favicon_px"), 16, 64, 32),
    company_name: String(formData.get("company_name") ?? "").trim() || null,
    company_email: String(formData.get("company_email") ?? "").trim() || null,
    company_phone: String(formData.get("company_phone") ?? "").trim() || null,
    company_address: String(formData.get("company_address") ?? "").trim() || null,
    company_cnpj: String(formData.get("company_cnpj") ?? "").trim() || null,
    updated_at: new Date().toISOString(),
  };
  try {
    const supa = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE ?? process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    const { error } = await supa.from("brand_settings").upsert(patch, { onConflict: "id" });
    if (error) return { error: error.message };
    revalidateTag("brand-settings");
    revalidatePath("/", "layout");
    return { success: "Identidade visual e informações institucionais salvas." };
  } catch (e) { return { error: e instanceof Error ? e.message : "Falha ao salvar." }; }
}
