'use client'

import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { problems } from '@/lib/content'
import { MaskedWords, FadeUp, ease } from './motion-text'

export function Problems() {
  return (
    <section id="problema" className="mx-auto max-w-6xl px-5 py-28 md:py-40">
      <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
        <div className="flex flex-col gap-6 md:sticky md:top-32 md:self-start">
          <p className="text-sm uppercase tracking-[0.22em] text-muted-foreground">Por qué existe</p>
          <h2 className="font-display text-4xl font-bold leading-[0.95] tracking-tight text-balance md:text-6xl">
            <MaskedWords text="Una granja no se maneja de memoria." />
          </h2>
          <FadeUp delay={0.2}>
            <p className="max-w-sm text-pretty leading-relaxed text-muted-foreground">
              Un buen control ayuda a ahorrar dinero, evitar pérdidas y vender mejor. Si sabes cuántos animales tienes, cuánto gastaste y qué cosecha viene, puedes planificar.
            </p>
          </FadeUp>
        </div>

        <ol className="flex flex-col">
          {problems.map((p, i) => (
            <motion.li
              key={p.before}
              initial="hidden"
              whileInView="shown"
              viewport={{ once: true, margin: '-25% 0px' }}
              className="group flex flex-col gap-3 border-t border-border py-8 last:border-b"
            >
              <div className="relative self-start">
                <motion.p
                  variants={{ hidden: { opacity: 1 }, shown: { opacity: 0.45 } }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="text-lg text-muted-foreground md:text-xl"
                >
                  {p.before}
                </motion.p>
                <motion.span
                  aria-hidden
                  variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1 } }}
                  transition={{ duration: 0.7, ease, delay: 0.25 }}
                  className="absolute left-0 top-1/2 h-0.5 w-full origin-left bg-destructive/70"
                />
              </div>
              <div className="flex items-start gap-4 overflow-hidden">
                <motion.span
                  variants={{ hidden: { x: -30, opacity: 0 }, shown: { x: 0, opacity: 1 } }}
                  transition={{ duration: 0.6, ease, delay: 0.75 }}
                  className="mt-1.5 grid size-7 shrink-0 place-items-center rounded-full bg-tag text-tag-foreground"
                >
                  <ArrowRight className="size-4" />
                </motion.span>
                <motion.p
                  variants={{ hidden: { y: '100%', opacity: 0 }, shown: { y: '0%', opacity: 1 } }}
                  transition={{ duration: 0.8, ease, delay: 0.85 }}
                  className="font-display text-2xl font-semibold leading-tight tracking-tight text-balance md:text-4xl"
                >
                  {p.after}
                </motion.p>
              </div>
              <span className="sr-only">Problema {i + 1}</span>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
