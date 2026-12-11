'use client'

import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'

export function AdminWelcome({ onExplore }: { onExplore: () => void }) {
  const reduceMotion = useReducedMotion()
  return <section aria-labelledby="admin-welcome-title" className="mb-8 overflow-hidden rounded-2xl bg-foreground text-primary-foreground"><div className="grid md:grid-cols-[1.2fr_0.8fr]"><div className="flex min-h-72 flex-col justify-between gap-10 p-7 md:p-10"><motion.div initial={reduceMotion ? false : {opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:.5}}><p className="text-xs font-semibold uppercase tracking-[0.2em] text-tag">El Hato / Panel administrativo</p><h1 id="admin-welcome-title" className="mt-5 max-w-xl text-balance font-display text-4xl font-bold leading-[1.05] tracking-tight lg:text-5xl">Cada día cuenta en tu granja.</h1><p className="mt-4 max-w-md text-sm leading-relaxed text-primary-foreground/75 sm:text-base">Tus animales, cosechas y movimientos, organizados para que puedas ver el panorama completo.</p></motion.div><button onClick={onExplore} className="group flex w-fit items-center gap-5 border-b border-tag pb-2 text-sm font-semibold text-tag">Explorar animales <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"/></button></div><div className="min-h-56 overflow-hidden md:min-h-full"><motion.img initial={reduceMotion ? false : {scale:1.06}} animate={{scale:1}} transition={{duration:1}} src="/img/paisaje-real.jpg" alt="Campos de cultivo al aire libre" className="size-full min-h-56 object-cover"/></div></div></section>
}
