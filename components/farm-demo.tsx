'use client'

import { createContext, useContext, useReducer, type ReactNode } from 'react'

export type Section = 'animales' | 'cultivos' | 'produccion' | 'productos' | 'inventario' | 'finanzas' | 'equipo' | 'tareas'
export type Item = { id: number; section: Section; name: string; category: string; quantity: number; unit: string; amount: number; image: string; published: boolean; description?: string }
export type Order = { id: number; product: string; quantity: number; unit: string; amount: number; status: 'Pendiente' | 'En revisión' | 'Completado'; kind: 'Compra' | 'Información'; message: string }
const initialItems: Item[] = [
  { id: 1, section: 'animales', name: 'Ganado bovino', category: 'Bovinos', quantity: 42, unit: 'animales', amount: 28000, image: '/img/catalogo-ganado.jpg', published: true },
  { id: 2, section: 'animales', name: 'Gallinas de campo', category: 'Aves', quantity: 120, unit: 'animales', amount: 650, image: '/img/catalogo-aves.jpg', published: true },
  { id: 3, section: 'cultivos', name: 'Cosecha de vegetales', category: 'Cosechas', quantity: 80, unit: 'libras', amount: 65, image: '/img/productos/vegetales.jpg', published: true },
  { id: 4, section: 'productos', name: 'Huevos frescos', category: 'Productos', quantity: 50, unit: 'docenas', amount: 180, image: '/img/huevos-frescos-real.jpg', published: true },
  { id: 5, section: 'inventario', name: 'Alimento para aves', category: 'Alimento', quantity: 12, unit: 'sacos', amount: 0, image: '/img/mod-inventario.png', published: false },
  { id: 6, section: 'finanzas', name: 'Venta de productos', category: 'Ingreso', quantity: 1, unit: 'movimiento', amount: 48000, image: '/img/mod-finanzas.png', published: false },
  { id: 7, section: 'finanzas', name: 'Alimento y suministros', category: 'Gasto', quantity: 1, unit: 'movimiento', amount: 18500, image: '/img/mod-finanzas.png', published: false },
  { id: 8, section: 'produccion', name: 'Recolección de huevos', category: 'Producción diaria', quantity: 20, unit: 'docenas', amount: 0, image: '/img/hero-gallinas.png', published: false },
  { id: 9, section: 'equipo', name: 'María Rodríguez', category: 'Encargada de animales', quantity: 1, unit: 'persona', amount: 0, image: '/img/mod-equipo.png', published: false },
  { id: 10, section: 'equipo', name: 'José Martínez', category: 'Encargado de cultivos', quantity: 1, unit: 'persona', amount: 0, image: '/img/mod-equipo.png', published: false },
  { id: 11, section: 'finanzas', name: 'Venta de huevos', category: 'Ingreso', quantity: 1, unit: 'movimiento', amount: 12500, image: '/img/mod-finanzas.png', published: false },
  { id: 12, section: 'finanzas', name: 'Servicios veterinarios', category: 'Gasto', quantity: 1, unit: 'movimiento', amount: 4600, image: '/img/mod-finanzas.png', published: false },
  { id: 13, section: 'finanzas', name: 'Venta de cosecha', category: 'Ingreso', quantity: 1, unit: 'movimiento', amount: 8200, image: '/img/mod-finanzas.png', published: false },
  { id: 14, section: 'finanzas', name: 'Mantenimiento', category: 'Gasto', quantity: 1, unit: 'movimiento', amount: 3200, image: '/img/mod-finanzas.png', published: false },
]
type State = { items: Item[]; orders: Order[]; nextId: number }
type Action = { type: 'addItem'; item: Omit<Item, 'id'> } | { type: 'toggle'; id: number } | { type: 'addOrder'; product: Item; quantity: number; kind: Order['kind']; message: string } | { type: 'advance'; id: number }
function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'addItem': return { ...state, items: [...state.items, { ...action.item, id: state.nextId }], nextId: state.nextId + 1 }
    case 'toggle': return { ...state, items: state.items.map(item => item.id === action.id ? { ...item, published: !item.published } : item) }
    case 'addOrder': return { ...state, orders: [...state.orders, { id: state.nextId, product: action.product.name, quantity: action.quantity, unit: action.product.unit, amount: action.kind === 'Compra' ? action.product.amount * action.quantity : 0, status: 'Pendiente', kind: action.kind, message: action.message }], nextId: state.nextId + 1 }
    case 'advance': {
      const order = state.orders.find(order => order.id === action.id)
      if (!order || order.status === 'Completado') return state
      const completed = order.status === 'En revisión'
      const sale: Item | null = completed && order.kind === 'Compra' ? { id: state.nextId, section: 'finanzas', name: `Venta: ${order.product}`, category: 'Ingreso', quantity: 1, unit: 'venta', amount: order.amount, image: '/img/mod-finanzas.png', published: false } : null
      return { ...state, orders: state.orders.map(current => current.id === order.id ? { ...current, status: completed ? 'Completado' : 'En revisión' } : current), items: sale ? [...state.items, sale] : state.items, nextId: sale ? state.nextId + 1 : state.nextId }
    }
  }
}
type FarmContext = { items: Item[]; orders: Order[]; addItem: (item: Omit<Item, 'id'>) => void; toggle: (id: number) => void; addOrder: (product: Item, quantity: number, kind: Order['kind'], message: string) => void; advance: (id: number) => void }
const Context = createContext<FarmContext | null>(null)
export function FarmDemoProvider({ children, extraItems = [] }: { children: ReactNode; extraItems?: Item[] }) {
  const [state, dispatch] = useReducer(reducer, { items: [...initialItems, ...extraItems], orders: [
    { id: 101, product: 'Huevos frescos', quantity: 4, unit: 'docenas', amount: 720, status: 'Pendiente', kind: 'Compra', message: '' },
    { id: 102, product: 'Cosecha de vegetales', quantity: 10, unit: 'libras', amount: 650, status: 'En revisión', kind: 'Compra', message: '' },
    { id: 103, product: 'Gallinas de campo', quantity: 2, unit: 'animales', amount: 1300, status: 'Completado', kind: 'Compra', message: '' },
  ], nextId: Math.max(103, ...initialItems.map(item => item.id), ...extraItems.map(item => item.id)) + 1 })
  return <Context.Provider value={{ ...state, addItem: item => dispatch({ type: 'addItem', item }), toggle: id => dispatch({ type: 'toggle', id }), addOrder: (product, quantity, kind, message) => dispatch({ type: 'addOrder', product, quantity, kind, message }), advance: id => dispatch({ type: 'advance', id }) }}>{children}</Context.Provider>
}
export function useFarmDemo() { const context = useContext(Context); if (!context) throw new Error('FarmDemoProvider missing'); return context }
export const money = (amount: number) => `RD$ ${new Intl.NumberFormat('es-DO').format(amount)}`
