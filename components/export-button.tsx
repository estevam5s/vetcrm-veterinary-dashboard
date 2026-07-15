"use client"

import { useSubscription } from "@/hooks/use-subscription"
import { Button } from "@/components/ui/button"
import { Download, Lock } from "lucide-react"
import Link from "next/link"

function toCsv(rows: Record<string, any>[]) {
  if (!rows.length) return ""
  const headers = Object.keys(rows[0])
  const esc = (v: any) => `"${String(v ?? "").replace(/"/g, '""')}"`
  return [headers.join(","), ...rows.map((r) => headers.map((h) => esc(r[h])).join(","))].join("\n")
}

/** Exportação CSV — recurso a partir do plano Starter (gating real por plano). */
export function ExportButton({ filename, rows }: { filename: string; rows: Record<string, any>[] }) {
  const { planSlug, isAdmin } = useSubscription()
  const allowed = isAdmin || ["starter", "pro", "enterprise"].includes(planSlug)

  if (!allowed) {
    return (
      <Button asChild variant="outline" size="sm" className="gap-2" title="Disponível a partir do plano Starter">
        <Link href="/plan"><Lock className="size-4" /> Exportar CSV</Link>
      </Button>
    )
  }
  const download = () => {
    const blob = new Blob(["﻿" + toCsv(rows)], { type: "text/csv;charset=utf-8" })
    const a = document.createElement("a")
    a.href = URL.createObjectURL(blob); a.download = `${filename}-${Date.now()}.csv`; a.click()
  }
  return <Button onClick={download} variant="outline" size="sm" className="gap-2"><Download className="size-4" /> Exportar CSV</Button>
}
