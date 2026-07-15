import Image from "next/image"
import type { Pet } from "@/lib/types"

const SPECIES: Record<string, { emoji: string; bg: string }> = {
  dog: { emoji: "🐕", bg: "bg-teal-100 text-teal-700" },
  cat: { emoji: "🐈", bg: "bg-amber-100 text-amber-700" },
  bird: { emoji: "🐦", bg: "bg-sky-100 text-sky-700" },
  rabbit: { emoji: "🐰", bg: "bg-pink-100 text-pink-700" },
  reptile: { emoji: "🦎", bg: "bg-green-100 text-green-700" },
  other: { emoji: "🐾", bg: "bg-slate-100 text-slate-700" },
}

export function PetAvatar({ pet, size = 36 }: { pet: Pick<Pet, "name" | "species" | "imageUrl">; size?: number }) {
  const s = SPECIES[pet.species] || SPECIES.other
  if (pet.imageUrl) {
    return (
      <div className="rounded-full overflow-hidden shrink-0 ring-1 ring-border" style={{ width: size, height: size }}>
        <Image src={pet.imageUrl} alt={pet.name} width={size} height={size} className="size-full object-cover" />
      </div>
    )
  }
  return (
    <div className={`flex items-center justify-center rounded-full shrink-0 ${s.bg}`} style={{ width: size, height: size, fontSize: size * 0.5 }} aria-label={pet.species}>
      <span>{s.emoji}</span>
    </div>
  )
}

const OWNER_COLORS = [
  "bg-teal-600", "bg-emerald-600", "bg-sky-600", "bg-indigo-600",
  "bg-violet-600", "bg-rose-600", "bg-amber-600", "bg-cyan-600",
]

export function OwnerAvatar({ name, size = 36 }: { name: string; size?: number }) {
  const initials = name.split(" ").filter(Boolean).slice(0, 2).map((p) => p[0]).join("").toUpperCase() || "?"
  const idx = Array.from(name).reduce((a, c) => a + c.charCodeAt(0), 0) % OWNER_COLORS.length
  return (
    <div className={`flex items-center justify-center rounded-full shrink-0 text-white font-semibold ${OWNER_COLORS[idx]}`} style={{ width: size, height: size, fontSize: size * 0.36 }}>
      {initials}
    </div>
  )
}
