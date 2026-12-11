'use client'

import Image from 'next/image'
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { ArrowDown } from 'lucide-react'
import { heroSlides } from '@/lib/content'
import { MaskedWords, ease } from './motion-text'
import { cn } from '@/lib/utils'

const DURATION = 6500

export function Hero() {
  const [index, setIndex] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-30%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  useEffect(() => {
    const id = setTimeout(() => setIndex((i) => (i + 1) % heroSlides.length), DURATION)
    return () => clearTimeout(id)
  }, [index])

  const slide = heroSlides[index]

  return (
    <section
      ref={sectionRef}
      id="inicio"
      className="grain relative isolate h-[100svh] min-h-[640px] overflow-hidden bg-foreground text-primary-foreground"
    >
      <motion.div style={{ y: imageY }} className="absolute inset-0 -z-10">
        <AnimatePresence initial={false}>
          <motion.div
            key={slide.src}
            className="absolute inset-0"
            initial={{ opacity: 0, clipPath: 'inset(0 0 0 100%)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0 0%)' }}
            exit={{ opacity: 0.6 }}
            transition={{ duration: 1.4, ease }}
          >
            <motion.div
              className="absolute inset-0"
              initial={{ scale: 1.18 }}
              animate={{ scale: 1.02 }}
              transition={{ duration: DURATION / 1000 + 1.5, ease: 'linear' }}
            >
              <Image src={slide.src} alt={slide.alt} fill priority={index === 0} sizes="100vw" className="object-cover" />
            </motion.div>
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/30 to-foreground/40" />
      </motion.div>

      <motion.div
        style={{ y: textY, opacity: fade }}
        className="mx-auto flex h-full max-w-6xl flex-col justify-end gap-10 px-5 pb-10 md:pb-14"
      >
        <div className="flex flex-col gap-6">
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.3 }}
            className="flex items-center gap-3 text-sm uppercase tracking-[0.22em] text-primary-foreground/75"
          >
            <span className="h-px w-10 bg-tag" />
            Aplicación para el manejo de granja
          </motion.p>
          <h1 className="font-display text-[clamp(3rem,9vw,8.5rem)] font-bold leading-[0.88] tracking-[-0.04em]">
            <MaskedWords text="La granja entera," delay={0.4} />
            <MaskedWords text="en una sola pantalla." delay={0.62} className="text-tag" />
          </h1>
        </div>

        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 1.2 }}
            className="max-w-md text-pretty text-base leading-relaxed text-primary-foreground/80 md:text-lg"
          >
            Animales, cosechas, inventario, gastos y ventas en un panel privado. Y un portal público donde tus clientes ven lo que hay y lo piden.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 1.35 }}
            className="flex w-full max-w-sm flex-col gap-4"
          >
            <div className="flex items-center gap-3 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={slide.tag}
                  initial={{ y: 24, opacity: 0, rotate: -6 }}
                  animate={{ y: 0, opacity: 1, rotate: 0 }}
                  exit={{ y: -24, opacity: 0, rotate: 6 }}
                  transition={{ duration: 0.55, ease }}
                  className="flex items-center gap-3"
                >
                  <span className="relative rounded-md rounded-t-2xl bg-tag px-3 pb-1.5 pt-3 font-display text-sm font-bold tabular-nums tracking-wider text-tag-foreground">
                    <span className="absolute left-1/2 top-1 size-1.5 -translate-x-1/2 rounded-full bg-foreground/60" />
                    {slide.tag}
                  </span>
                  <span className="flex flex-col text-sm leading-tight">
                    <span className="font-medium">{slide.place}</span>
                    <span className="text-primary-foreground/70">{slide.note}</span>
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="flex gap-2" role="tablist" aria-label="Imágenes de la granja">
              {heroSlides.map((s, i) => (
                <button
                  key={s.src}
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Ver ${s.place}`}
                  onClick={() => setIndex(i)}
                  className="relative h-1 flex-1 overflow-hidden rounded-full bg-primary-foreground/25"
                >
                  <motion.span
                    key={`${i}-${index}`}
                    className={cn('absolute inset-0 origin-left rounded-full bg-tag', i < index && 'scale-x-100')}
                    initial={{ scaleX: i < index ? 1 : 0 }}
                    animate={{ scaleX: i <= index ? 1 : 0 }}
                    transition={i === index ? { duration: DURATION / 1000, ease: 'linear' } : { duration: 0 }}
                  />
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.a
          href="#problema"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="hidden items-center gap-2 self-start text-xs uppercase tracking-[0.2em] text-primary-foreground/60 hover:text-primary-foreground md:flex"
        >
          <motion.span animate={{ y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
            <ArrowDown className="size-4" />
          </motion.span>
          Desliza
        </motion.a>
      </motion.div>
    </section>
  )
}
