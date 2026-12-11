'use client'

import Image from 'next/image'
import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { MaskedWords, FadeUp } from './motion-text'

const scope = [
  { label: 'Idioma', value: 'Español' },
  { label: 'Moneda', value: 'RD$' },
  { label: 'Dispositivos', value: 'PC, tablet y celular' },
  { label: 'Modalidad', value: 'Demostración temporal' },
]

export function Closing() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1.25, 1])

  return (
    <section ref={ref} id="contacto" className="relative isolate overflow-hidden text-primary-foreground">
      <motion.div style={{ scale }} className="absolute inset-0 -z-10">
        <Image src="/img/hero-ganado.png" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-foreground/75" />
      </motion.div>
      <div className="mx-auto grid max-w-6xl gap-14 px-5 py-28 md:grid-cols-[1.2fr_1fr] md:py-40">
        <div className="flex flex-col gap-8">
          <h2 className="font-display text-5xl font-bold leading-[0.9] tracking-[-0.03em] md:text-7xl">
            <MaskedWords text="Planifica mejor." />
            <MaskedWords text="Pierde menos." delay={0.12} />
            <MaskedWords text="Vende más." delay={0.24} className="text-tag" />
          </h2>
          <dl className="grid max-w-md grid-cols-2 gap-x-6 gap-y-5">{scope.map((s) => <div key={s.label} className="flex flex-col gap-1 border-t border-primary-foreground/20 pt-3"><dt className="text-xs uppercase tracking-[0.15em] text-primary-foreground/55">{s.label}</dt><dd className="text-sm">{s.value}</dd></div>)}</dl>
        </div>
        <FadeUp><div className="flex flex-col gap-5 rounded-2xl bg-background/95 p-6 text-foreground shadow-2xl backdrop-blur md:p-8"><p className="text-sm font-semibold uppercase tracking-widest text-primary">Conoce El Hato</p><h3 className="font-display text-3xl font-semibold tracking-tight">Tu granja en un solo lugar.</h3><p className="leading-relaxed text-muted-foreground">Explora el catálogo y prueba el panel de gestión con datos de ejemplo. Los cambios de esta demostración son temporales.</p><a href="/sistema" className="group mt-2 flex items-center justify-between rounded-full bg-foreground py-2 pl-5 pr-2 text-background">Explorar el sistema<span className="grid size-9 place-items-center rounded-full bg-tag text-tag-foreground transition-transform duration-500 group-hover:rotate-45"><ArrowUpRight className="size-4" /></span></a></div></FadeUp>
      </div>
      <footer className="border-t border-primary-foreground/15"><div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-6 text-sm text-primary-foreground/60 md:flex-row md:items-center md:justify-between"><span className="font-display font-semibold text-primary-foreground">El Hato</span><span>Aplicación web para el manejo integral de una granja</span><span>{'© 2026'}</span></div></footer>
    </section>
  )
}
