import { redirect } from "next/navigation";
import { getUser } from "@/lib/api/helpers";
import { isAdminEmail } from "@/lib/tfa";
import { getBrandSettings } from "@/lib/brand-settings";
import { BrandSettingsForm } from "@/components/brand-settings-form";

export const metadata = { title: "Marca e identidade — Admin" };
export const dynamic = "force-dynamic";

export default async function AdminMarcaPage() {
  const user = await getUser();
  if (!user || !isAdminEmail(user.email)) redirect("/");
  const settings = await getBrandSettings();
  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-2xl font-bold">Marca e identidade visual</h1>
      <p className="mt-1 text-sm text-muted-foreground">Personalize o tamanho das logos (site, login, dashboard, admin, produtos Stripe e favicon) e edite as informações institucionais exibidas no site.</p>
      <div className="mt-8"><BrandSettingsForm settings={settings} /></div>
    </div>
  );
}
