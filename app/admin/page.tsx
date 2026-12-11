import { redirect } from 'next/navigation'
import { AdminDashboard } from '@/components/admin-dashboard'
import { AdminSessionLifecycle } from '@/components/admin-session-lifecycle'
import { AppHeader } from '@/components/app-header'
import { SystemHero } from '@/components/system-hero'
import { signOut } from '@/app/ingresar/actions'
import { hasDemoSession } from '@/lib/demo-auth'

export default async function AdminPage() {
  if (!(await hasDemoSession())) redirect('/ingresar')
  return <div className="min-h-screen bg-background text-foreground"><AdminSessionLifecycle/><AppHeader/><SystemHero area="admin"/><div className="mx-auto flex max-w-[1600px] justify-end px-5 pt-4 lg:px-10"><form action={signOut}><button className="rounded-full border border-border px-4 py-2 text-sm font-semibold hover:bg-secondary">Cerrar sesión</button></form></div><div id="contenido-admin" className="scroll-reveal-content scroll-mt-48 md:scroll-mt-24"><AdminDashboard/></div></div>
}
