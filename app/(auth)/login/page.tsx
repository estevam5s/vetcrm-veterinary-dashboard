"use client"

import { Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import AuthExperience from "@/components/auth-experience"

export const dynamic = "force-dynamic"

const HERO = "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=1400&q=80"

export default function LoginPage() {
  return <Suspense fallback={null}><Inner /></Suspense>
}

function Inner() {
  const router = useRouter()
  const params = useSearchParams()
  const supabase = createClient()

  async function onLogin(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error || !data.user) return "E-mail ou senha incorretos."
    const { data: prof } = await supabase.from("profiles").select("role").eq("id", data.user.id).maybeSingle()
    const next = params.get("next")
    const target = (prof as { role?: string } | null)?.role === "admin" ? "/admin" : next || "/dashboard"
    router.push(target); router.refresh()
  }

  async function onGoogle() {
    const next = params.get("next") || "/dashboard"
    await supabase.auth.signInWithOAuth({ provider: "google", options: { redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}` } })
  }

  return (
    <AuthExperience
      mode="login"
      appName="VetCRM"
      logoSrc="/brand-logo.png"
      siteUrl="/"
      loginUrl="/login"
      registerUrl="/register"
      heroImageSrc={HERO}
      heroTagline="Cada pet merece o melhor cuidado — e você, a melhor gestão."
      accent="#0d9488"
      onLogin={onLogin}
      onGoogle={onGoogle}
    />
  )
}
