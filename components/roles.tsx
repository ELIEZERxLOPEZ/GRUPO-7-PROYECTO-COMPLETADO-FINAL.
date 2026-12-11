'use client'

import { motion } from 'motion/react'
import { Check, Minus } from 'lucide-react'
import { permissions, roles } from '@/lib/content'
import { MaskedWords, ease } from './motion-text'

export function Roles() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-28 md:py-40">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h2 className="font-display text-4xl font-bold leading-[0.95] tracking-tight md:text-6xl">
          <MaskedWords text="Cada quien entra" />
          <MaskedWords text="hasta donde le toca." delay={0.15} className="text-primary" />
        </h2>
        <p className="max-w-xs text-pretty leading-relaxed text-muted-foreground">
          Contraseñas cifradas, roles con permisos distintos y cierre de sesión por inactividad.
        </p>
      </div>

      <div className="mt-14 overflow-x-auto">
        <table className="w-full min-w-[44rem] border-collapse text-left">
          <caption className="sr-only">Permisos por tipo de usuario</caption>
          <thead>
            <tr className="text-xs uppercase tracking-[0.15em] text-muted-foreground">
              <th className="py-4 pr-4 font-normal">Usuario</th>
              {permissions.map((p) => (
                <th key={p} className="px-3 py-4 text-center font-normal">
                  {p}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {roles.map((r, ri) => (
              <motion.tr
                key={r.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10% 0px' }}
                transition={{ duration: 0.7, ease, delay: ri * 0.1 }}
                className="group border-t border-border transition-colors hover:bg-card"
              >
                <th scope="row" className="py-6 pr-4 font-normal">
                  <span className="block font-display text-xl font-semibold tracking-tight md:text-2xl">{r.name}</span>
                  <span className="text-sm text-muted-foreground">{r.who}</span>
                </th>
                {r.can.map((ok, ci) => (
                  <td key={permissions[ci]} className="px-3 py-6 text-center">
                    <motion.span
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: 'spring', stiffness: 380, damping: 18, delay: 0.3 + ri * 0.1 + ci * 0.06 }}
                      className={
                        ok
                          ? 'inline-grid size-8 place-items-center rounded-full bg-primary text-primary-foreground'
                          : 'inline-grid size-8 place-items-center rounded-full text-border'
                      }
                    >
                      {ok ? <Check className="size-4" aria-label="Sí" /> : <Minus className="size-4" aria-label="No" />}
                    </motion.span>
                  </td>
                ))}
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
