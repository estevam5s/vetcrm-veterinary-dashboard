"use client"

import { useState, useEffect, useRef } from "react"

/** Personagens animados (baseado em claude-code/prompt/login.md) — acompanham o cursor
 *  e "viram de costas" ao digitar a senha. Autocontido. */
function EyeBall({ size = 18, pupilSize = 7, maxDistance = 5, isBlinking = false, look }: {
  size?: number; pupilSize?: number; maxDistance?: number; isBlinking?: boolean; look?: { x: number; y: number }
}) {
  const [m, setM] = useState({ x: 0, y: 0 })
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const h = (e: MouseEvent) => setM({ x: e.clientX, y: e.clientY })
    window.addEventListener("mousemove", h)
    return () => window.removeEventListener("mousemove", h)
  }, [])
  let pos = { x: 0, y: 0 }
  if (look) pos = look
  else if (ref.current) {
    const r = ref.current.getBoundingClientRect()
    const dx = m.x - (r.left + r.width / 2), dy = m.y - (r.top + r.height / 2)
    const d = Math.min(Math.hypot(dx, dy), maxDistance), a = Math.atan2(dy, dx)
    pos = { x: Math.cos(a) * d, y: Math.sin(a) * d }
  }
  return (
    <div ref={ref} className="rounded-full flex items-center justify-center transition-all duration-150"
      style={{ width: size, height: isBlinking ? 2 : size, background: "#fff", overflow: "hidden" }}>
      {!isBlinking && <div className="rounded-full" style={{ width: pupilSize, height: pupilSize, background: "#2D2D2D", transform: `translate(${pos.x}px,${pos.y}px)`, transition: "transform .1s ease-out" }} />}
    </div>
  )
}

export default function AuthMascot({ typing = false, hidden = false }: { typing?: boolean; hidden?: boolean }) {
  const [mx, setMx] = useState(0)
  const [blinkA, setBlinkA] = useState(false)
  const [blinkB, setBlinkB] = useState(false)
  const a = useRef<HTMLDivElement>(null), b = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const h = (e: MouseEvent) => setMx(e.clientX)
    window.addEventListener("mousemove", h); return () => window.removeEventListener("mousemove", h)
  }, [])
  useEffect(() => {
    const loop = (set: (v: boolean) => void): any => setTimeout(() => { set(true); setTimeout(() => { set(false); loop(set) }, 150) }, Math.random() * 4000 + 3000)
    const t1 = loop(setBlinkA), t2 = loop(setBlinkB)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])
  const lean = (r: React.RefObject<HTMLDivElement>) => {
    if (!r.current) return 0
    const rect = r.current.getBoundingClientRect()
    return Math.max(-6, Math.min(6, -(mx - (rect.left + rect.width / 2)) / 120))
  }
  return (
    <div className="relative" style={{ width: 440, height: 340 }} aria-hidden>
      <div ref={a} className="absolute bottom-0 transition-all duration-700"
        style={{ left: 60, width: 150, height: typing || hidden ? 340 : 310, background: "#0d9488", borderRadius: "10px 10px 0 0", zIndex: 1, transform: `skewX(${lean(a)}deg)`, transformOrigin: "bottom center" }}>
        {!hidden && <div className="absolute flex gap-7" style={{ left: 38, top: 36 }}><EyeBall isBlinking={blinkA} /><EyeBall isBlinking={blinkA} /></div>}
      </div>
      <div ref={b} className="absolute bottom-0 transition-all duration-700"
        style={{ left: 200, width: 110, height: 260, background: "#2D2D2D", borderRadius: "8px 8px 0 0", zIndex: 2, transform: `skewX(${lean(b) * 1.5}deg)`, transformOrigin: "bottom center" }}>
        {!hidden && <div className="absolute flex gap-5" style={{ left: 22, top: 28 }}><EyeBall size={16} pupilSize={6} maxDistance={4} isBlinking={blinkB} /><EyeBall size={16} pupilSize={6} maxDistance={4} isBlinking={blinkB} /></div>}
      </div>
      <div className="absolute bottom-0 transition-all duration-700" style={{ left: 0, width: 200, height: 165, zIndex: 3, background: "#5eead4", borderRadius: "110px 110px 0 0" }}>
        {!hidden && <div className="absolute flex gap-7" style={{ left: 68, top: 78 }}><div className="rounded-full" style={{ width: 12, height: 12, background: "#0f172a" }} /><div className="rounded-full" style={{ width: 12, height: 12, background: "#0f172a" }} /></div>}
      </div>
      <div className="absolute bottom-0 transition-all duration-700" style={{ left: 270, width: 130, height: 195, background: "#fbbf24", borderRadius: "65px 65px 0 0", zIndex: 4 }}>
        {!hidden && <>
          <div className="absolute flex gap-5" style={{ left: 44, top: 38 }}><div className="rounded-full" style={{ width: 12, height: 12, background: "#0f172a" }} /><div className="rounded-full" style={{ width: 12, height: 12, background: "#0f172a" }} /></div>
          <div className="absolute rounded-full" style={{ left: 36, top: 84, width: 70, height: 4, background: "#0f172a" }} />
        </>}
      </div>
    </div>
  )
}
