"use client"

import Link from "next/link"
import { Stethoscope } from "lucide-react"
import { Typewriter } from "./typewriter"

// Split-screen de autenticação no design do prompt login-vetcrm.md:
// formulário à esquerda, imagem de PET à direita com citação em máquina de escrever.
export function AuthShell({
  children,
  image,
  quote,
  onFocusCapture,
  onBlurCapture,
}: {
  children: React.ReactNode
  image: { src: string; alt: string }
  quote: { text: string; author: string }
  onFocusCapture?: () => void
  onBlurCapture?: () => void
}) {
  return (
    <div className="grid min-h-screen w-full md:grid-cols-2">
      {/* Formulário */}
      <div
        className="flex min-h-screen flex-col items-center justify-center p-6 sm:p-10"
        onFocusCapture={onFocusCapture}
        onBlurCapture={onBlurCapture}
      >
        <div className="w-full max-w-[400px]">
          <Link href="/" className="mb-8 flex items-center justify-center gap-2 text-lg font-semibold md:justify-start">
            <img src="/brand-logo.png" alt="VetCRM" className="size-9 rounded-xl object-contain" />
            VetCRM
          </Link>
          {children}
        </div>
      </div>

      {/* Imagem de pet + citação */}
      <div
        className="relative hidden bg-cover bg-center md:block"
        style={{ backgroundImage: `url(${image.src})` }}
        aria-label={image.alt}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/30" />
        <div className="relative z-10 flex h-full flex-col justify-end p-10 text-white">
          <blockquote className="space-y-2">
            <p className="text-2xl font-semibold leading-snug">
              “<Typewriter key={quote.text} text={quote.text} />”
            </p>
            <cite className="block text-sm font-light not-italic text-white/70">— {quote.author}</cite>
          </blockquote>
        </div>
      </div>
    </div>
  )
}
