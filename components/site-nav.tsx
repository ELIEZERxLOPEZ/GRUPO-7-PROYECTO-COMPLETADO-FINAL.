'use client'

import { motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { ease } from './motion-text'

const links = [
  { href: '#problema', label: 'El problema' },
  { href: '#modulos', label: 'Módulos' },
  { href: '#especies', label: 'Especies' },
  { href: '#panel', label: 'Panel' },
  { href: '#flujo', label: 'Cómo funciona' },
]

export function SiteNav() {
  const { scrollY } = useScroll()
  const [solid, setSolid] = useState(false)
  const [hidden, setHidden] = useState(false)

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setSolid(y > 80)
    setHidden(y > 400 && y > prev)
  })

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: hidden ? -100 : 0, opacity: 1 }}
      transition={{ duration: 0.7, ease }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
    >
      <nav
        aria-label="Principal"
        className={cn(
          'flex w-full max-w-6xl items-center justify-between gap-6 rounded-full px-5 py-3 transition-colors duration-500',
          solid
            ? 'bg-foreground/85 text-background shadow-lg shadow-foreground/10 backdrop-blur-xl'
            : 'bg-transparent text-primary-foreground',
        )}
      >
        <a href="#inicio" className="flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-md bg-tag font-display text-sm font-bold text-tag-foreground">
            H
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">El Hato</span>
        </a>
        <ul className="hidden items-center gap-7 text-sm md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="group relative opacity-80 transition-opacity hover:opacity-100">
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-500 group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>
        <a
          href="/sistema"
          className="rounded-full bg-tag px-4 py-2 text-sm font-medium text-tag-foreground transition-transform hover:scale-[1.04] active:scale-95"
        >
          Entrar al sistema
        </a>
      </nav>
    </motion.header>
  )
}
