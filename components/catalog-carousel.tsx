'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react'

const slides = [
  { image: '/img/hero-ganado.png', eyebrow: 'Bienvenidos a El Hato', title: 'La vida en el campo, más cerca.', description: 'Descubre todo lo que hace crecer a nuestra granja.', action: 'animales', label: 'Conoce los animales' },
  { image: '/img/hero-cosecha.png', eyebrow: 'De la tierra a tu mesa', title: 'Una cosecha llena de vida.', description: 'Frutas, vegetales y productos para disfrutar lo mejor del campo.', action: 'cultivos', label: 'Explora las cosechas' },
  { image: '/img/insumos-granja.png', eyebrow: 'Todo para cuidar la granja', title: 'El cuidado está en cada detalle.', description: 'Alimentos, herramientas y suministros para el día a día.', action: 'insumos', label: 'Ver suministros' },
]

export function CatalogCarousel({ onSelect }: { onSelect: (category: string) => void }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduced = useReducedMotion()
  useEffect(() => {
    if (paused || reduced) return
    const timer = window.setInterval(() => setIndex(current => (current + 1) % slides.length), 6500)
    return () => window.clearInterval(timer)
  }, [paused, reduced])
  const slide = slides[index]
  const move = (step: number) => { setIndex(current => (current + step + slides.length) % slides.length); setPaused(true) }
  return <section aria-label="Destacados de la granja" aria-roledescription="carrusel" className="relative isolate overflow-hidden rounded-3xl bg-foreground text-primary-foreground">
    <div className="absolute inset-0 -z-10"><AnimatePresence initial={false}><motion.img key={slide.image} src={slide.image} alt="" initial={reduced ? false : {opacity: 0, scale: 1.04}} animate={{opacity: 1, scale: 1}} exit={{opacity: 0}} transition={{duration: .65}} className="absolute inset-0 size-full object-cover" /></AnimatePresence><div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/65 to-foreground/20" /></div>
    <div className="flex min-h-96 flex-col justify-between gap-10 p-6 sm:p-10 lg:min-h-[430px] lg:p-12">
      <div className="max-w-2xl" aria-live="polite"><p className="text-xs font-bold uppercase tracking-[.2em] text-tag">{slide.eyebrow}</p><h2 className="mt-4 text-balance font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">{slide.title}</h2><p className="mt-4 max-w-md text-base leading-relaxed text-primary-foreground/85">{slide.description}</p><button onClick={() => { onSelect(slide.action); document.getElementById('explorar')?.scrollIntoView({behavior: reduced ? 'auto' : 'smooth'}) }} className="mt-6 inline-flex items-center gap-3 rounded-full bg-tag px-5 py-3 text-sm font-bold text-tag-foreground transition-transform hover:scale-105">{slide.label}<ArrowRight size={16}/></button></div>
      <div className="flex items-center justify-between gap-4"><div className="flex items-center gap-2">{slides.map((item, i) => <button key={item.image} onClick={() => {setIndex(i); setPaused(true)}} aria-label={`Mostrar imagen ${i + 1}: ${item.eyebrow}`} aria-pressed={index === i} className={`h-2 rounded-full transition-all ${index === i ? 'w-9 bg-tag' : 'w-2 bg-primary-foreground/60'}`} />)}</div><div className="flex gap-2"><button onClick={() => setPaused(!paused)} aria-label={paused ? 'Reanudar carrusel' : 'Pausar carrusel'} className="grid size-10 place-items-center rounded-full border border-primary-foreground/50 hover:bg-primary-foreground/15">{paused ? <Play size={16}/> : <Pause size={16}/>}</button><button onClick={() => move(-1)} aria-label="Imagen anterior" className="grid size-10 place-items-center rounded-full border border-primary-foreground/50 hover:bg-primary-foreground/15"><ArrowLeft size={17}/></button><button onClick={() => move(1)} aria-label="Imagen siguiente" className="grid size-10 place-items-center rounded-full border border-primary-foreground/50 hover:bg-primary-foreground/15"><ArrowRight size={17}/></button></div></div>
    </div>
  </section>
}
