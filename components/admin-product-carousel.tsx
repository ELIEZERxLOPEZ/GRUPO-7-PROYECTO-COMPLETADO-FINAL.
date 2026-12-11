'use client'

import { useEffect, useState } from 'react'
import { leaveAdmin } from '@/app/ingresar/actions'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { money, useFarmDemo } from '@/components/farm-demo'

export function AdminProductCarousel() {
  const { items } = useFarmDemo()
  const products = items.filter(item => item.published)
  const [index, setIndex] = useState(0)
  const reduced = useReducedMotion()
  useEffect(() => { if (index >= products.length) setIndex(0) }, [index, products.length])
  const product = products[index] ?? products[0]
  if (!product) return null
  const move = (step: number) => setIndex(current => (current + step + products.length) % products.length)

  return <section aria-label="Productos destacados" aria-roledescription="carrusel" className="overflow-hidden rounded-3xl bg-foreground text-background">
    <div className="grid md:grid-cols-[1fr_0.9fr]">
      <div className="flex min-h-80 flex-col justify-between gap-8 p-6 sm:p-8 lg:p-10">
        <div><p className="text-xs font-bold uppercase tracking-[.2em] text-tag">El Hato / Desde la granja</p><h1 className="mt-4 max-w-lg text-balance font-display text-4xl font-bold leading-[1.05] tracking-tight lg:text-5xl">Todo lo que cultivas, en un solo lugar<span className="text-tag">.</span></h1><p className="mt-4 max-w-md text-sm leading-relaxed text-background/75">Una vista de tu granja y de los productos que tienes publicados en el catálogo.</p></div>
        <div className="flex flex-wrap items-end justify-between gap-5"><AnimatePresence mode="wait" initial={false}><motion.div key={product.id} initial={reduced ? false : {opacity:0,y:10}} animate={{opacity:1,y:0}} exit={reduced ? {} : {opacity:0,y:-8}} transition={{duration:.25}} aria-live="polite"><p className="text-xs font-semibold uppercase tracking-wider text-background/65">Destacado · {product.name}</p><p className="mt-1 font-display text-3xl font-bold text-tag">{money(product.amount)} <span className="font-sans text-sm font-normal text-background/75">/ {product.unit}</span></p></motion.div></AnimatePresence><form action={leaveAdmin.bind(null, '/sistema')}><button type="submit" className="group flex items-center gap-2 border-b border-tag pb-2 text-sm font-semibold text-tag">Ver catálogo <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"/></button></form></div>
      </div>
      <div className="relative min-h-56 overflow-hidden md:min-h-full"><AnimatePresence initial={false}><motion.img key={product.id} src={product.image} alt="" initial={reduced ? false : {opacity:0,scale:1.04}} animate={{opacity:1,scale:1}} exit={{opacity:0}} transition={{duration:.5}} className="absolute inset-0 size-full object-cover"/></AnimatePresence><div className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full bg-foreground/90 p-1.5 text-background"><span className="px-3 text-xs font-semibold">{String(index + 1).padStart(2,'0')} / {String(products.length).padStart(2,'0')}</span><button onClick={() => move(-1)} aria-label="Producto anterior" className="grid size-10 place-items-center rounded-full border border-background/40 transition-colors hover:bg-background/20"><ArrowLeft size={16}/></button><button onClick={() => move(1)} aria-label="Producto siguiente" className="grid size-10 place-items-center rounded-full bg-tag text-tag-foreground transition-transform hover:scale-105"><ArrowRight size={16}/></button></div></div>
    </div>
  </section>
}
