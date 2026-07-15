"use client"

import { useEffect, useState } from "react"

// Efeito de máquina de escrever (do prompt login-vetcrm.md).
export function Typewriter({ text, speed = 55, cursor = "|" }: { text: string; speed?: number; cursor?: string }) {
  const [out, setOut] = useState("")
  const [i, setI] = useState(0)
  useEffect(() => {
    if (i >= text.length) return
    const t = setTimeout(() => { setOut((p) => p + text[i]); setI((p) => p + 1) }, speed)
    return () => clearTimeout(t)
  }, [i, text, speed])
  return <span>{out}<span className="animate-pulse">{cursor}</span></span>
}
