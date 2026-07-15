import type React from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { ScrollFX } from "@/components/scroll-fx"

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollFX />
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}
