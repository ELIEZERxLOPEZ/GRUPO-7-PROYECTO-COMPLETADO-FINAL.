'use client'

import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { adminFlow, clientFlow } from '@/lib/content'
import { MaskedWords, ease } from './motion-text'

function Flow({ title, subtitle, steps }: { title: string; subtitle: string; steps: string[] }) {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] })
  const line = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-1">
        <h3 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">{title}</h3>
        <p className="text-sm text-primary-foreground/60">{subtitle}</p>
      </div>
      <ol ref={ref} className="relative flex flex-col gap-7 pl-12">
        <span className="absolute bottom-2 left-[15px] top-2 w-px bg-primary-foreground/15" aria-hidden />
        <motion.span style={{ height: line }} className="absolute left-[15px] top-2 w-px bg-tag" aria-hidden />
        {steps.map((s, i) => (
          <motion.li
            key={s}
            initial={{ opacity: 0.25, x: 12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ margin: '-45% 0px -45% 0px' }}
            transition={{ duration: 0.6, ease }}
            className="relative leading-relaxed"
          >
            <span className="absolute -left-12 top-0 grid size-8 place-items-center rounded-full bg-foreground font-display text-sm font-semibold tabular-nums ring-1 ring-tag">
              {i + 1}
            </span>
            {s}
          </motion.li>
        ))}
      </ol>
    </div>
  )
}

export function Flows() {
  return (
    <section id="flujo" className="grain bg-foreground py-28 text-primary-foreground md:py-40">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="max-w-3xl font-display text-4xl font-bold leading-[0.95] tracking-tight md:text-6xl">
          <MaskedWords text="Del potrero al pedido," />
          <MaskedWords text="paso a paso." delay={0.15} className="text-tag" />
        </h2>
        <div className="mt-16 grid gap-16 md:grid-cols-2 md:gap-20">
          <Flow title="Flujo del cliente" subtitle="Desde el portal público" steps={clientFlow} />
          <Flow title="Flujo del encargado" subtitle="Desde el panel administrativo" steps={adminFlow} />
        </div>
      </div>
    </section>
  )
}
