'use client'

import { money, useFarmDemo, type Item } from '@/components/farm-demo'

const panel = 'rounded-2xl border border-border bg-card p-6'
const number = (value: number) => new Intl.NumberFormat('es-DO').format(value)

function ReportList({ items, empty }: { items: Item[]; empty: string }) {
  if (!items.length) return <p className="py-5 text-sm text-muted-foreground">{empty}</p>
  return <ul className="flex flex-col divide-y divide-border">{items.map(item => <li key={item.id} className="flex items-start justify-between gap-4 py-4"><div className="min-w-0"><p className="break-words text-sm font-medium">{item.name}</p><p className="mt-1 text-sm text-muted-foreground">{item.category}</p></div><p className="shrink-0 text-right text-sm font-semibold">{number(item.quantity)} {item.unit}</p></li>)}</ul>
}

export function FarmReport() {
  const { items, orders } = useFarmDemo()
  const animals = items.filter(item => item.section === 'animales')
  const crops = items.filter(item => item.section === 'cultivos')
  const production = items.filter(item => item.section === 'produccion')
  const inventory = items.filter(item => item.section === 'inventario')
  const movements = items.filter(item => item.section === 'finanzas')
  const income = movements.filter(item => item.category === 'Ingreso').reduce((sum, item) => sum + item.amount, 0)
  const expenses = movements.filter(item => item.category === 'Gasto').reduce((sum, item) => sum + item.amount, 0)
  const completedSales = orders.filter(order => order.kind === 'Compra' && order.status === 'Completado').reduce((sum, order) => sum + order.amount, 0)
  const animalCount = animals.reduce((sum, item) => sum + item.quantity, 0)
  const metrics = [
    { label: 'Animales', value: number(animalCount), detail: `${animals.length} registros` },
    { label: 'Cultivos y cosechas', value: number(crops.length), detail: 'Registros de cultivos' },
    { label: 'Producción', value: number(production.length), detail: 'Registros de producción' },
    { label: 'En catálogo', value: number(items.filter(item => item.published).length), detail: 'Publicaciones visibles' },
  ]
  return <div className="flex flex-col gap-5">
    <section className={panel}>
      <div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="font-display text-xl font-semibold">Balance de la granja</h2><p className="mt-1 text-sm text-muted-foreground">Calculado a partir de los movimientos de esta visita.</p></div><span className="rounded-full bg-secondary px-3 py-1 text-sm font-medium text-secondary-foreground">Datos de demostración</span></div>
      <div className="mt-6 grid gap-5 sm:grid-cols-3">{[['Ingresos', income], ['Gastos', expenses], ['Balance', income - expenses]].map(([label, value]) => <div key={label}><p className="text-sm text-muted-foreground">{label}</p><p className="mt-2 font-display text-2xl font-bold">{money(Number(value))}</p></div>)}</div>
      <p className="mt-6 border-t border-border pt-4 text-sm text-muted-foreground">Las ventas completadas se registran como ingresos y ya están incluidas en el balance.</p>
    </section>
    <section aria-label="Indicadores de la granja" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{metrics.map(metric => <div key={metric.label} className={panel}><p className="text-sm text-muted-foreground">{metric.label}</p><p className="mt-3 font-display text-2xl font-bold">{metric.value}</p><p className="mt-2 text-sm text-muted-foreground">{metric.detail}</p></div>)}</section>
    <div className="grid gap-5 xl:grid-cols-2">
      <section className={panel}><h2 className="font-display text-xl font-semibold">Movimientos financieros</h2><p className="mt-1 text-sm text-muted-foreground">Ingresos y gastos registrados en la demostración.</p>{movements.length ? <ul className="mt-3 flex flex-col divide-y divide-border">{movements.slice().reverse().map(item => <li key={item.id} className="flex items-start justify-between gap-4 py-4"><div className="min-w-0"><p className="break-words text-sm font-medium">{item.name}</p><p className="mt-1 text-sm text-muted-foreground">{item.category}</p></div><p className="shrink-0 text-right text-sm font-semibold">{item.category === 'Gasto' ? '− ' : '+ '}{money(item.amount)}</p></li>)}</ul> : <p className="py-5 text-sm text-muted-foreground">No hay movimientos registrados.</p>}</section>
      <section className={panel}><h2 className="font-display text-xl font-semibold">Solicitudes y ventas</h2><p className="mt-1 text-sm text-muted-foreground">Estado de las solicitudes recibidas en esta visita.</p><dl className="mt-3 flex flex-col divide-y divide-border">{(['Pendiente', 'En revisión', 'Completado'] as const).map(status => <div key={status} className="flex justify-between gap-4 py-4 text-sm"><dt>{status}</dt><dd className="font-semibold">{number(orders.filter(order => order.status === status).length)}</dd></div>)}<div className="flex justify-between gap-4 py-4 text-sm"><dt>Ventas completadas</dt><dd className="font-semibold">{money(completedSales)}</dd></div></dl><p className="text-sm text-muted-foreground">Las solicitudes de información no cuentan como ventas.</p></section>
      <section className={panel}><h2 className="font-display text-xl font-semibold">Animales registrados</h2><p className="mt-1 text-sm text-muted-foreground">Cantidades por registro y categoría.</p><ReportList items={animals} empty="No hay animales registrados." /></section>
      <section className={panel}><h2 className="font-display text-xl font-semibold">Inventario disponible</h2><p className="mt-1 text-sm text-muted-foreground">Cantidades registradas de cada suministro.</p><ReportList items={inventory} empty="No hay artículos de inventario registrados." /></section>
      <section className={panel}><h2 className="font-display text-xl font-semibold">Cultivos y cosechas</h2><p className="mt-1 text-sm text-muted-foreground">Detalle de los registros de cultivos.</p><ReportList items={crops} empty="No hay cultivos registrados." /></section>
      <section className={panel}><h2 className="font-display text-xl font-semibold">Producción</h2><p className="mt-1 text-sm text-muted-foreground">Actividad registrada por producto.</p><ReportList items={production} empty="No hay producción registrada." /></section>
    </div>
  </div>
}
