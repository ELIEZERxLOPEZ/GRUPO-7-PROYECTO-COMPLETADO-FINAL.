'use client'

import Image from 'next/image'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { species } from '@/lib/content'
import { MaskedWords, ease } from './motion-text'
import { cn } from '@/lib/utils'

export function Species() {
  const [active, setActive] = useState(0)

  return (
    <section id="especies" className="overflow-hidden py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-4xl font-bold leading-[0.95] tracking-tight md:text-6xl">
            <MaskedWords text="Siete especies," />
            <MaskedWords text="un solo registro." delay={0.15} className="text-primary" />
          </h2>
          <p className="max-w-xs text-pretty leading-relaxed text-muted-foreground">
            Las más comunes de una granja, cada una con la producción que le corresponde.
          </p>
        </div>

        <div className="mt-14 flex h-[34rem] flex-col gap-2 md:h-[30rem] md:flex-row">
          {species.map((s, i) => {
            const isActive = i === active
            return (
              <motion.button
                key={s.code}
                type="button"
                layout
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                aria-expanded={isActive}
                aria-label={`${s.name}: ${s.detail}`}
                transition={{ layout: { duration: 0.7, ease } }}
                className={cn(
                  'relative min-h-12 overflow-hidden rounded-2xl text-left text-primary-foreground outline-offset-4',
                  isActive ? 'flex-[6]' : 'flex-1',
                )}
              >
                <Image
                  src={s.img}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className={cn('object-cover transition-all duration-700', isActive ? 'scale-100' : 'scale-125 grayscale-[60%]')}
                />
                <span
                  className={cn(
                    'absolute inset-0 transition-colors duration-700',
                    isActive ? 'bg-gradient-to-t from-foreground/85 via-foreground/10 to-transparent' : 'bg-foreground/55',
                  )}
                />
                <span
                  className={cn(
                    'absolute font-display text-xs font-bold tracking-widest transition-all duration-500',
                    isActive
                      ? 'left-5 top-5 rounded-md rounded-t-xl bg-tag px-2.5 pb-1 pt-2 text-tag-foreground'
                      : 'left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 md:-rotate-90',
                  )}
                >
                  {s.code}
                </span>
                <AnimatePresence>
                  {isActive && (
                    <motion.span
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 12 }}
                      transition={{ duration: 0.5, ease, delay: 0.25 }}
                      className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4"
                    >
                      <span className="flex flex-col gap-1">
                        <span className="font-display text-3xl font-semibold tracking-tight md:text-5xl">{s.name}</span>
                        <span className="text-sm text-primary-foreground/75">{s.detail}</span>
                      </span>
                      <span className="shrink-0 rounded-full border border-primary-foreground/40 px-3 py-1 text-xs backdrop-blur-sm">
                        {s.yield}
                      </span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            )
          })}
        </div>
      </div>

      <div className="mt-20 flex overflow-hidden border-y border-border py-5" aria-hidden>
        <div className="animate-marquee flex w-max gap-10 whitespace-nowrap font-display text-3xl font-semibold tracking-tight text-muted-foreground/60 md:text-5xl">
          {[...species, ...species].map((s, i) => (
            <span key={`${s.code}-${i}`} className="flex items-center gap-10">
              {s.detail}
              <span className="size-3 rounded-full bg-tag" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
