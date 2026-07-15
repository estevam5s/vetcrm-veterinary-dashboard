import AdminApp from "@/components/admin/admin-app"

export const metadata = { title: "Admin · VetCRM", robots: { index: false } }

export default function AdminCatchAll() {
  return <AdminApp />
}
