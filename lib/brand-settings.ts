import "server-only";
import { unstable_cache } from "next/cache";
import { createClient } from "@supabase/supabase-js";

export interface BrandSettings {
  logo_site_px: number; logo_login_px: number; logo_dashboard_px: number;
  logo_admin_px: number; logo_stripe_px: number; favicon_px: number;
  company_name: string | null; company_email: string | null; company_phone: string | null;
  company_address: string | null; company_cnpj: string | null;
}
export const BRAND_FALLBACK: BrandSettings = {
  logo_site_px: 40, logo_login_px: 48, logo_dashboard_px: 36, logo_admin_px: 36,
  logo_stripe_px: 128, favicon_px: 32, company_name: "VetCRM", company_email: null,
  company_phone: null, company_address: null, company_cnpj: null,
};
function admin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const key = process.env.SUPABASE_SERVICE_ROLE ?? process.env.SUPABASE_SERVICE_ROLE_KEY!;
  return createClient(url, key, { auth: { persistSession: false } });
}
async function fetchBrand(): Promise<BrandSettings> {
  try {
    const { data } = await admin().from("brand_settings").select("*").eq("id", 1).maybeSingle();
    return data ? ({ ...BRAND_FALLBACK, ...data } as BrandSettings) : BRAND_FALLBACK;
  } catch { return BRAND_FALLBACK; }
}
export const getBrandSettings = unstable_cache(fetchBrand, ["brand-settings"], { revalidate: 30, tags: ["brand-settings"] });
