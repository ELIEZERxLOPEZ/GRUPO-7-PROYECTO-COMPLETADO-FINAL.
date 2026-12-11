'use server'

import { redirect } from 'next/navigation'
import { demoAuthConfigured, endDemoSession, startDemoSession } from '@/lib/demo-auth'

export async function signIn(formData: FormData) {
  if (!demoAuthConfigured()) return { error: 'El acceso de demostración aún no está configurado.' }
  const email = formData.get('email')
  const password = formData.get('password')
  if (typeof email !== 'string' || typeof password !== 'string' || !(await startDemoSession(email, password))) {
    return { error: 'Correo o contraseña incorrectos. Inténtalo de nuevo.' }
  }
  return { error: null }
}

export async function signOut() {
  await endDemoSession()
  redirect('/ingresar')
}

export async function leaveAdmin(destination: string) {
  const allowedDestinations = ['/', '/sistema', '/mis-pedidos']
  if (!allowedDestinations.includes(destination)) throw new Error('Destino no permitido')
  await endDemoSession()
  redirect(destination)
}
