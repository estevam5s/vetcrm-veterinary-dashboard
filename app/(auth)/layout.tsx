import type React from "react"

// Layout das rotas de autenticação — SEM navbar e SEM footer.
export default function AuthLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <div className="min-h-screen bg-background">{children}</div>
}
