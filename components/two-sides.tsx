'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { MaskedWords, FadeUp } from './motion-text'

const sides = [
  {
    label: 'Portal público',
    href: '/sistema',
    action: 'Ir al catálogo',
    audience: 'Para los clientes',
    img: '/img/hero-cosecha.png',
    text: 'La cara visible de la granja. Cualquiera entra, ve qué animales, cosechas y productos hay, y se comunica. Con una cuenta, hace pedidos y ve su historial.',
    items: ['Inicio y quiénes somos', 'Catálogo con filtros y buscador', 'Solicitud de compra', 'Mi cuenta y mis pedidos'],
  },
  {
    label: 'Panel administrativo',
    href: '/admin',
    action: 'Entrar al panel',
    audience: 'Para el equipo',
    img: '/img/hero-establo.png',
    text: 'La parte de trabajo. Solo entran personas autorizadas. Desde aquí se registra todo, y lo que el administrador publica aparece solo en el portal.',
    items: ['Dashboard con alertas', 'Animales, cultivos e inventario', 'Finanzas y ventas', 'Empleados y reportes'],
  },
]

function SideCard({ side, i }: { side: (typeof sides)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%'])
  const clip = useTransform(scrollYProgress, [0, 0.35], ['inset(18% 12% 18% 12% round 24px)', 'inset(0% 0% 0% 0% round 16px)'])

  return (
    <div ref={ref} className={i === 1 ? 'md:mt-40' : ''}>
      <Link href={side.href} aria-label={`${side.action}: ${side.label}`} className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
        <motion.div style={{ clipPath: clip }} className="relative aspect-[4/5] overflow-hidden rounded-2xl">
          <motion.div style={{ y }} className="absolute -inset-y-[14%] inset-x-0">
            <Image src={side.img} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" />
          </motion.div>
          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 bg-gradient-to-t from-foreground/90 to-transparent p-6 text-primary-foreground">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <span className="font-display text-2xl font-semibold tracking-tight md:text-3xl">{side.label}</span>
              <span className="rounded-full border border-primary-foreground/40 px-3 py-1 text-xs">{side.audience}</span>
            </div>
            <span className="flex items-center gap-2 text-sm font-semibold underline underline-offset-4">{side.action}<ArrowUpRight size={16} aria-hidden="true" /></span>
          </div>
        </motion.div>
      </Link>
      <FadeUp className="mt-6 flex flex-col gap-5">
        <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">{side.text}</p>
        <ul className="flex flex-wrap gap-2">
          {side.items.map((it) => (
            <li key={it} className="rounded-full bg-secondary px-3 py-1.5 text-sm">
              {it}
            </li>
          ))}
        </ul>
      </FadeUp>
    </div>
  )
}

export function TwoSides() {
  return (
    <section className="bg-card py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-4xl font-bold leading-[0.95] tracking-tight md:text-6xl">
            <MaskedWords text="Dos caras," />
            <MaskedWords text="una misma información." delay={0.15} className="text-primary" />
          </h2>
          <FadeUp className="max-w-xs">
            <p className="text-pretty leading-relaxed text-muted-foreground">
              Lo que se marca como publicado aparece en el portal. Lo que el cliente pide llega al panel. Lo que se vende se descuenta solo.
            </p>
          </FadeUp>
        </div>
        <div className="mt-16 grid gap-16 md:grid-cols-2 md:gap-10">
          {sides.map((s, i) => (
            <SideCard key={s.label} side={s} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
