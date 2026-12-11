'use client'

import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight, CheckCircle2, Clock3, PackageOpen } from 'lucide-react'
import { money, useFarmDemo } from '@/components/farm-demo'

export function AdminOrders() {
  const { orders, items, advance } = useFarmDemo()
  const reduced = useReducedMotion()
  const counts = [
    { label: 'Pendientes', value: orders.filter(order => order.status === 'Pendiente').length, icon: Clock3 },
    { label: 'En revisión', value: orders.filter(order => order.status === 'En revisión').length, icon: PackageOpen },
    { label: 'Completados', value: orders.filter(order => order.status === 'Completado').length, icon: CheckCircle2 },
  ]
  return <div className="flex flex-col gap-6">
    <div className="grid gap-3 sm:grid-cols-3">{counts.map(({label,value,icon:Icon}) => <div key={label} className="rounded-2xl border border-border bg-card p-5"><div className="flex items-center justify-between text-muted-foreground"><span className="text-sm font-medium">{label}</span><Icon size={19} className="text-primary"/></div><p className="mt-4 font-display text-3xl font-bold">{String(value).padStart(2,'0')}</p></div>)}</div>
    <section className="overflow-hidden rounded-2xl border border-border bg-card"><div className="flex flex-wrap items-end justify-between gap-3 border-b border-border p-5 md:p-6"><div><p className="text-xs font-bold uppercase tracking-[.16em] text-primary">Actividad de la granja</p><h2 className="mt-2 font-display text-2xl font-semibold">Solicitudes recibidas</h2></div><p className="text-sm text-muted-foreground">{orders.length} solicitudes de ejemplo</p></div>
      <div className="flex flex-col">{orders.slice().reverse().map((order,index) => { const item = items.find(item => item.name === order.product); return <motion.article key={order.id} initial={reduced ? false : {opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:.3,delay:reduced ? 0 : Math.min(index,6)*.05}} className="group flex flex-wrap items-center gap-4 border-b border-border p-5 last:border-0 md:px-6"><img src={item?.image || '/img/paisaje-real.jpg'} alt="" className="size-20 rounded-xl object-cover"/><div className="min-w-40 flex-1"><p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Solicitud #{String(order.id).padStart(4,'0')} · {order.kind}</p><h3 className="mt-1 font-display text-xl font-semibold">{order.product}</h3><p className="mt-1 text-sm text-muted-foreground">{order.quantity} {order.unit}{order.message ? ` · ${order.message}` : ''}</p></div><div className="flex min-w-36 flex-col items-start gap-2 sm:items-end"><span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${order.status === 'Pendiente' ? 'bg-tag text-tag-foreground' : 'bg-secondary text-secondary-foreground'}`}>{order.status}</span><p className="font-display text-lg font-semibold">{order.kind === 'Compra' ? money(order.amount) : 'Consulta'}</p></div>{order.status !== 'Completado' && <button onClick={() => advance(order.id)} className="flex items-center gap-2 rounded-full border border-border px-4 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-secondary">{order.status === 'En revisión' ? (order.kind === 'Compra' ? 'Completar venta' : 'Completar solicitud') : 'Revisar pedido'} <ArrowRight size={16}/></button>}</motion.article>})}{orders.length === 0 && <p className="p-8 text-muted-foreground">Todavía no hay solicitudes de prueba. Puedes crear una desde el catálogo.</p>}</div>
    </section>
  </div>
}
