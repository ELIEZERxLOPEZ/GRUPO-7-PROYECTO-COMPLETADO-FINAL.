'use client'

import { motion } from 'motion/react'
import {
  Bell,
  Boxes,
  ClipboardList,
  LayoutGrid,
  PawPrint,
  ShoppingBasket,
  Sprout,
  Users,
  Wallet,
  FileDown,
} from 'lucide-react'
import { CountUp, MaskedWords, ease } from './motion-text'
import { cn } from '@/lib/utils'

const nav = [
  { icon: LayoutGrid, label: 'Dashboard' },
  { icon: PawPrint, label: 'Animales' },
  { icon: Sprout, label: 'Cultivos' },
  { icon: Boxes, label: 'Inventario' },
  { icon: Wallet, label: 'Finanzas' },
  { icon: ShoppingBasket, label: 'Ventas' },
  { icon: Users, label: 'Empleados' },
  { icon: ClipboardList, label: 'Reportes' },
]

const kpis = [
  { label: 'Animales activos', value: 318, prefix: '', note: '+6 este mes' },
  { label: 'Ingresos del mes', value: 486500, prefix: 'RD$ ', note: '+12% vs. mayo' },
  { label: 'Gastos del mes', value: 291200, prefix: 'RD$ ', note: 'Alimento: 41%' },
  { label: 'Pedidos nuevos', value: 14, prefix: '', note: '5 por confirmar' },
]

const months = [
  { m: 'Ene', in: 52, out: 38 },
  { m: 'Feb', in: 48, out: 41 },
  { m: 'Mar', in: 61, out: 39 },
  { m: 'Abr', in: 58, out: 44 },
  { m: 'May', in: 70, out: 46 },
  { m: 'Jun', in: 82, out: 49 },
]

const alerts = [
  { tag: 'BOV-0142', text: 'Vacuna aftosa', when: 'Jueves', tone: 'tag' },
  { tag: 'INV-ALM', text: 'Alimento de ponedoras bajo el mínimo', when: 'Hoy', tone: 'danger' },
  { tag: 'POR-0021', text: 'Parto estimado', when: '3 días', tone: 'tag' },
]

const orders = [
  { client: 'Colmado Doña Rosa', item: '30 docenas de huevos', total: 'RD$ 7,500', status: 'Pendiente' },
  { client: 'Restaurante El Conuco', item: '2 qq de plátano', total: 'RD$ 4,800', status: 'Confirmado' },
  { client: 'Luis Fernández', item: 'Novilla BOV-0098', total: 'RD$ 68,000', status: 'Entregado' },
  { client: 'Supermercado La Vega', item: '40 L de leche', total: 'RD$ 2,400', status: 'Confirmado' },
]

const statusStyle: Record<string, string> = {
  Pendiente: 'bg-tag/30 text-foreground',
  Confirmado: 'bg-primary/15 text-primary',
  Entregado: 'bg-foreground text-background',
}

export function DashboardPreview() {
  return (
    <section id="panel" className="bg-secondary py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="font-display text-4xl font-bold leading-[0.95] tracking-tight md:text-6xl">
            <MaskedWords text="Lo primero que ves" />
            <MaskedWords text="al llegar al panel." delay={0.15} className="text-primary" />
          </h2>
          <p className="max-w-xs text-pretty leading-relaxed text-muted-foreground">
            Módulos a la izquierda, indicadores y alertas arriba, pedidos recientes abajo. Datos de ejemplo.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 80, rotateX: 14, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
          viewport={{ once: true, margin: '-15% 0px' }}
          transition={{ duration: 1.2, ease }}
          style={{ transformPerspective: 1400 }}
          className="mt-14 overflow-hidden rounded-2xl bg-card shadow-2xl shadow-foreground/15 ring-1 ring-border"
        >
          <div className="flex items-center justify-between border-b border-border px-5 py-3">
            <div className="flex items-center gap-2">
              <span className="size-2.5 rounded-full bg-border" />
              <span className="size-2.5 rounded-full bg-border" />
              <span className="size-2.5 rounded-full bg-border" />
            </div>
            <span className="text-xs text-muted-foreground">panel.elhato.do</span>
            <Bell className="size-4 text-muted-foreground" aria-hidden />
          </div>

          <div className="grid md:grid-cols-[13rem_1fr]">
            <aside className="hidden flex-col gap-1 border-r border-border bg-muted/50 p-3 md:flex">
              {nav.map((n, i) => (
                <span
                  key={n.label}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2 text-sm',
                    i === 0 ? 'bg-foreground text-background' : 'text-muted-foreground',
                  )}
                >
                  <n.icon className="size-4" aria-hidden />
                  {n.label}
                </span>
              ))}
            </aside>

            <div className="flex flex-col gap-5 p-4 md:p-6">
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {kpis.map((k, i) => (
                  <motion.div
                    key={k.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, ease, delay: 0.4 + i * 0.08 }}
                    className="flex flex-col gap-2 rounded-xl border border-border p-4"
                  >
                    <span className="text-xs text-muted-foreground">{k.label}</span>
                    <CountUp to={k.value} prefix={k.prefix} className="font-display text-xl font-semibold tracking-tight md:text-2xl" />
                    <span className="text-xs text-muted-foreground">{k.note}</span>
                  </motion.div>
                ))}
              </div>

              <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
                <div className="flex flex-col gap-4 rounded-xl border border-border p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Balance 2026 (miles RD$)</span>
                    <span className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <span className="size-2 rounded-sm bg-primary" /> Ingresos
                      </span>
                      <span className="flex items-center gap-1.5">
                        <span className="size-2 rounded-sm bg-tag" /> Gastos
                      </span>
                    </span>
                  </div>
                  <div className="flex h-40 items-end justify-between gap-3" role="img" aria-label="Ingresos superan a los gastos cada mes, con tendencia al alza hasta junio">
                    {months.map((mo, i) => (
                      <div key={mo.m} className="flex flex-1 flex-col items-center gap-2">
                        <div className="flex h-32 w-full items-end justify-center gap-1">
                          <motion.span
                            initial={{ height: 0 }}
                            whileInView={{ height: `${mo.in}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease, delay: 0.6 + i * 0.07 }}
                            className="w-1/3 rounded-t bg-primary"
                          />
                          <motion.span
                            initial={{ height: 0 }}
                            whileInView={{ height: `${mo.out}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease, delay: 0.7 + i * 0.07 }}
                            className="w-1/3 rounded-t bg-tag"
                          />
                        </div>
                        <span className="text-xs text-muted-foreground">{mo.m}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-3 rounded-xl border border-border p-4">
                  <span className="text-sm font-medium">Alertas</span>
                  {alerts.map((a, i) => (
                    <motion.div
                      key={a.tag}
                      initial={{ opacity: 0, x: 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, ease, delay: 0.9 + i * 0.12 }}
                      className="flex items-center gap-3 rounded-lg bg-muted/60 p-3"
                    >
                      <span
                        className={cn(
                          'shrink-0 rounded px-1.5 py-0.5 font-display text-[11px] font-bold tracking-wider',
                          a.tone === 'danger' ? 'bg-destructive text-primary-foreground' : 'bg-tag text-tag-foreground',
                        )}
                      >
                        {a.tag}
                      </span>
                      <span className="flex-1 text-sm leading-snug">{a.text}</span>
                      <span className="text-xs text-muted-foreground">{a.when}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="overflow-x-auto rounded-xl border border-border">
                <div className="flex items-center justify-between border-b border-border px-4 py-3">
                  <span className="text-sm font-medium">Pedidos recientes</span>
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <FileDown className="size-3.5" aria-hidden /> PDF · Excel
                  </span>
                </div>
                <table className="w-full min-w-[34rem] text-sm">
                  <thead className="text-left text-xs text-muted-foreground">
                    <tr>
                      <th className="px-4 py-2 font-normal">Cliente</th>
                      <th className="px-4 py-2 font-normal">Producto</th>
                      <th className="px-4 py-2 font-normal">Total</th>
                      <th className="px-4 py-2 font-normal">Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((o) => (
                      <tr key={o.client} className="border-t border-border">
                        <td className="px-4 py-3 font-medium">{o.client}</td>
                        <td className="px-4 py-3 text-muted-foreground">{o.item}</td>
                        <td className="px-4 py-3 tabular-nums">{o.total}</td>
                        <td className="px-4 py-3">
                          <span className={cn('rounded-full px-2.5 py-1 text-xs', statusStyle[o.status])}>{o.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
