'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowDown, Pause, Play } from 'lucide-react'
import { ease } from '@/components/motion-text'

type Area = 'catalogo' | 'pedidos' | 'admin'

const areas: Record<Area, { eyebrow: string; first: string; highlight: string; description: string; target: string; label: string; slides: { src: string; title: string; note: string }[] }> = {
  catalogo: {
    eyebrow: 'El Hato · Catálogo de la granja',
    first: 'Todo lo que nace',
    highlight: 'en nuestra tierra.',
    description: 'Animales, cosechas y productos del campo en un solo lugar. Descubre lo que nuestra granja tiene para compartir.',
    target: 'contenido-catalogo', label: 'Explorar el catálogo',
    slides: [
      { src: '/img/hero-ganado.png', title: 'Animales', note: 'La vida de nuestra granja' },
      { src: '/img/hero-cosecha.png', title: 'Cosechas', note: 'De la tierra a tu mesa' },
      { src: '/img/hero-gallinas.png', title: 'Productos', note: 'Hechos en el campo' },
    ],
  },
  pedidos: {
    eyebrow: 'El Hato · Mi espacio',
    first: 'El campo,',
    highlight: 'más cerca de ti.',
    description: 'Tus solicitudes en un solo lugar. Desliza para conocer el estado de tus pedidos de demostración.',
    target: 'contenido-pedidos', label: 'Ver mis pedidos',
    slides: [
      { src: '/img/hero-cosecha.png', title: 'Tu selección', note: 'Productos de la granja' },
      { src: '/img/hero-gallinas.png', title: 'Tus solicitudes', note: 'Todo en un mismo lugar' },
      { src: '/img/hero-ganado.png', title: 'El Hato', note: 'Del campo, más cerca' },
    ],
  },
  admin: {
    eyebrow: 'El Hato · Panel administrativo',
    first: 'Tu granja entera,',
    highlight: 'bajo control.',
    description: 'Animales, cosechas, ventas y equipo. Desliza para explorar el panel y todo lo que ocurre en tu granja.',
    target: 'contenido-admin', label: 'Ir al panel',
    slides: [
      { src: '/img/hero-ganado.png', title: 'La granja', note: 'Una vista completa' },
      { src: '/img/hero-cosecha.png', title: 'Producción', note: 'Cada cosecha cuenta' },
      { src: '/img/equipo-granja.png', title: 'Tu equipo', note: 'Todos trabajando juntos' },
    ],
  },
}

export function SystemHero({ area }: { area: Area }) {
  const content = areas[area]
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduced = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-15%'])
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0])

  useEffect(() => {
    if (paused || reduced) return
    const timer = window.setInterval(() => setIndex(current => (current + 1) % content.slides.length), 6500)
    return () => window.clearInterval(timer)
  }, [content.slides.length, paused, reduced])

  const slide = content.slides[index]
  return (
    <section ref={ref} aria-label={`Presentación de ${content.eyebrow}`} className="relative isolate overflow-hidden bg-foreground text-primary-foreground">
      <motion.div style={reduced ? undefined : { y: imageY }} className="absolute inset-0 -z-10">
        <AnimatePresence initial={false}>
          <motion.img key={slide.src} src={slide.src} alt="" className="absolute inset-0 size-full object-cover" initial={reduced ? false : { opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : 1.2, ease }} />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/65 to-foreground/35" />
      </motion.div>
      <motion.div style={reduced ? undefined : { y: textY, opacity: fade }} className="mx-auto flex min-h-[calc(100svh-178px)] max-w-6xl flex-col justify-end gap-6 px-5 pb-8 pt-12 md:min-h-[calc(100svh-76px)] md:gap-10 md:pb-14 md:pt-20">
        <motion.div initial={reduced ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, ease }} className="flex flex-col gap-5">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/80 sm:text-sm"><span className="h-px w-10 bg-tag" />{content.eyebrow}</p>
          <h2 className="max-w-5xl text-balance font-display text-[clamp(3rem,8vw,7.5rem)] font-bold leading-[0.92] tracking-[-0.04em]">{content.first}<br/><span className="text-tag">{content.highlight}</span></h2>
        </motion.div>
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <p className="max-w-md text-pretty text-base leading-relaxed text-primary-foreground/85 md:text-lg">{content.description}</p>
          <div className="flex w-full max-w-sm flex-col gap-4" aria-label="Imágenes destacadas de la granja">
            <div className="flex items-center gap-3"><span className="rounded-md rounded-t-2xl bg-tag px-3 pb-2 pt-3 text-xs font-bold uppercase tracking-wider text-tag-foreground">El Hato</span><span className="flex flex-col text-sm leading-tight"><strong>{slide.title}</strong><span className="text-primary-foreground/75">{slide.note}</span></span></div>
            <div className="flex items-center gap-2">{content.slides.map((item, i) => <button key={item.src} onClick={() => { setIndex(i); setPaused(true) }} aria-label={`Mostrar ${item.title}`} aria-pressed={index === i} className="group flex h-8 flex-1 items-center"><span className={`h-1 w-full rounded-full transition-colors ${index === i ? 'bg-tag' : 'bg-primary-foreground/35 group-hover:bg-primary-foreground/70'}`} /></button>)}<button onClick={() => setPaused(value => !value)} aria-label={paused ? 'Reanudar imágenes' : 'Pausar imágenes'} className="grid size-8 place-items-center rounded-full text-primary-foreground hover:bg-primary-foreground/15">{paused ? <Play size={15}/> : <Pause size={15}/>}</button></div>
          </div>
        </div>
        <a href={`#${content.target}`} className="group inline-flex items-center gap-3 self-start text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/80 transition-colors hover:text-tag"><ArrowDown size={17} className="transition-transform group-hover:translate-y-1"/> Desliza · {content.label}</a>
      </motion.div>
    </section>
  )
}
