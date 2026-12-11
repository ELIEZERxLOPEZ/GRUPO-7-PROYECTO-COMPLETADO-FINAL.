'use client'

import { motion, useReducedMotion } from 'motion/react'
import type { Item } from '@/components/farm-demo'

export function ProductGallery({ item }: { item: Item }) {
  const reduceMotion = useReducedMotion()

  return (
    <div className="relative aspect-[4/4.3] min-w-0 overflow-hidden rounded-2xl bg-secondary md:aspect-[4/4.6]">
      <motion.img
        initial={reduceMotion ? false : { opacity: 0, scale: 1.025 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: .35 }}
        src={item.image}
        alt={item.name}
        className="size-full object-cover"
      />
      <span className="absolute left-4 top-4 rounded-full bg-card px-3 py-2 text-xs font-semibold text-card-foreground">{item.category} · El Hato</span>
    </div>
  )
}
