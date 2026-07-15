'use client'
import React from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { CheckCircleIcon, StarIcon } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'

type FREQUENCY = 'monthly' | 'yearly'
const frequencies: FREQUENCY[] = ['monthly', 'yearly']

export interface Plan {
  name: string
  info: string
  price: { monthly: number; yearly: number }
  features: { text: string }[]
  btn: { text: string; href: string }
  highlighted?: boolean
  free?: boolean
}

const fmt = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export function PricingSection({ plans, heading, description, className }: { plans: Plan[]; heading: string; description?: string; className?: string }) {
  const [frequency, setFrequency] = React.useState<FREQUENCY>('monthly')
  return (
    <div className={cn('flex w-full flex-col items-center justify-center space-y-6 p-4', className)}>
      <div className="mx-auto max-w-xl space-y-2 text-center">
        <h2 className="text-2xl font-bold tracking-tight md:text-3xl lg:text-4xl">{heading}</h2>
        {description && <p className="text-muted-foreground text-sm md:text-base">{description}</p>}
      </div>
      <div className="bg-muted/30 mx-auto flex w-fit rounded-full border p-1">
        {frequencies.map((freq) => (
          <button key={freq} onClick={() => setFrequency(freq)} className="relative px-4 py-1 text-sm capitalize">
            <span className="relative z-10 text-foreground">{freq === 'monthly' ? 'mensal' : 'anual'}</span>
            {frequency === freq && <motion.span layoutId="frequency" transition={{ type: 'spring', duration: 0.4 }} className="bg-foreground absolute inset-0 z-10 rounded-full mix-blend-difference" />}
          </button>
        ))}
      </div>
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {plans.map((plan) => (
          <div key={plan.name} className={cn('relative flex w-full flex-col rounded-lg border', plan.highlighted && 'border-teal-600 border-2 shadow-lg')}>
            <div className={cn('bg-muted/20 rounded-t-lg border-b p-4', plan.highlighted && 'bg-muted/40')}>
              <div className="absolute top-2 right-2 z-10 flex items-center gap-2">
                {plan.highlighted && <p className="bg-background flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs"><StarIcon className="h-3 w-3 fill-current" /> Popular</p>}
                {frequency === 'yearly' && !plan.free && <p className="bg-teal-600 text-white flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs">2 meses grátis</p>}
              </div>
              <div className="text-lg font-medium">{plan.name}</div>
              <p className="text-muted-foreground text-sm">{plan.info}</p>
              <h3 className="mt-2 flex items-end gap-1">
                <span className="text-3xl font-bold">{plan.free ? 'Grátis' : fmt(plan.price[frequency])}</span>
                {!plan.free && <span className="text-muted-foreground">/{frequency === 'monthly' ? 'mês' : 'ano'}</span>}
              </h3>
            </div>
            <div className={cn('text-muted-foreground space-y-3 px-4 py-6 text-sm', plan.highlighted && 'bg-muted/10')}>
              {plan.features.map((f, i) => <div key={i} className="flex items-center gap-2"><CheckCircleIcon className="text-teal-600 h-4 w-4 shrink-0" /><p>{f.text}</p></div>)}
            </div>
            <div className={cn('mt-auto w-full border-t p-3', plan.highlighted && 'bg-muted/40')}>
              <Button className={cn('w-full', plan.highlighted && 'bg-teal-600 hover:bg-teal-700')} variant={plan.highlighted ? 'default' : 'outline'} asChild>
                <Link href={plan.btn.href}>{plan.btn.text}</Link>
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
