import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Geist } from 'next/font/google'
import './globals.css'
import { FarmDemoProvider } from '@/components/farm-demo'
import { cms } from '@/lib/cms'

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  display: 'swap',
})

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'El Hato — Sistema para el manejo de granja',
  description:
    'Animales, cosechas, inventario, finanzas, ventas y empleados en un solo sistema, con un portal público para que tus clientes vean y pidan lo que produce la granja.',
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#1c2a21',
  width: 'device-width',
  initialScale: 1,
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const content = await cms.getEntry('granja', 'catalogo')
  const productos = (content?.data.productos ?? []).map(item => ({ ...item, published: true }))
  const equipo = (content?.data.equipo ?? []).map(item => ({ ...item, section: 'equipo' as const, quantity: 1, unit: 'persona', amount: 0, image: '/img/equipo-granja.png', published: false }))
  return (
    <html lang="es" className={`${bricolage.variable} ${geist.variable} bg-background`}>
      <body className="antialiased">
        <FarmDemoProvider extraItems={[...productos, ...equipo]}>{children}</FarmDemoProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
