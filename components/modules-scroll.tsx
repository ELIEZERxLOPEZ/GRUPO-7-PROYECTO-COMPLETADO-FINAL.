'use client'

import Image from 'next/image'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { modules } from '@/lib/content'

export function ModulesScroll() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [range, setRange] = useState(0)
  const [vh, setVh] = useState(800)

  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return
      setRange(Math.max(0, trackRef.current.scrollWidth - window.innerWidth))
      setVh(window.innerHeight)
    }
    measure()
    const ro = new ResizeObserver(measure)
    if (trackRef.current) ro.observe(trackRef.current)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 })
  const x = useTransform(smooth, [0, 1], [0, -range])
  const progress = useTransform(smooth, [0, 1], ['0%', '100%'])

  return (
    <section
      ref={sectionRef}
      id="modulos"
      className="relative bg-foreground text-primary-foreground"
      style={{ height: range + vh }}
    >
      <div className="grain sticky top-0 flex h-[100svh] flex-col justify-center gap-10 overflow-hidden py-20">
        <div className="mx-auto flex w-full max-w-6xl items-end justify-between gap-6 px-5">
          <div className="flex flex-col gap-3">
            <p className="text-sm uppercase tracking-[0.22em] text-primary-foreground/60">Módulos del panel</p>
            <h2 className="font-display text-4xl font-bold leading-[0.95] tracking-tight text-balance md:text-6xl">
              Cada rincón, <span className="text-tag">con su ficha.</span>
            </h2>
          </div>
          <div className="hidden w-48 flex-col gap-2 md:flex">
            <span className="text-xs text-primary-foreground/60">{modules.length} módulos</span>
            <div className="h-px w-full bg-primary-foreground/20">
              <motion.div style={{ width: progress }} className="h-px bg-tag" />
            </div>
          </div>
        </div>

        <motion.div ref={trackRef} style={{ x }} className="flex w-max gap-5 pl-5 pr-[10vw] md:gap-8 md:pl-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))]">
          {modules.map((m) => (
            <article
              key={m.code}
              className="group grid w-[84vw] shrink-0 grid-rows-[auto_1fr] overflow-hidden rounded-2xl bg-primary-foreground/[0.06] ring-1 ring-primary-foreground/10 md:w-[58vw] md:grid-cols-[1fr_1fr] md:grid-rows-1 lg:w-[46rem]"
            >
              <div className="relative h-52 overflow-hidden md:h-auto md:min-h-[26rem]">
                <Image
                  src={m.img}
                  alt={m.alt}
                  fill
                  sizes="(min-width: 768px) 30vw, 84vw"
                  className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110"
                />
                <span className="absolute left-4 top-4 rounded-md rounded-t-xl bg-tag px-2.5 pb-1 pt-2 font-display text-xs font-bold tracking-widest text-tag-foreground">
                  {m.code}
                </span>
              </div>
              <div className="flex flex-col justify-between gap-6 p-6 md:p-8">
                <div className="flex flex-col gap-4">
                  <h3 className="font-display text-3xl font-semibold tracking-tight">{m.title}</h3>
                  <p className="text-pretty text-sm leading-relaxed text-primary-foreground/70 md:text-base">{m.body}</p>
                </div>
                <ul className="flex flex-col">
                  {m.points.map((p) => (
                    <li
                      key={p}
                      className="flex items-center justify-between border-t border-primary-foreground/10 py-2.5 text-sm"
                    >
                      {p}
                      <span className="size-1.5 rounded-full bg-tag" />
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
