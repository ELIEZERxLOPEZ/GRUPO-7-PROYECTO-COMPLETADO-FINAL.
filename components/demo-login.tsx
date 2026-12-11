'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowLeft, ArrowRight, Eye, EyeOff, Leaf, LockKeyhole, Mail, Volume2, VolumeX } from 'lucide-react'
import { signIn } from '@/app/ingresar/actions'

export function DemoLogin({ configured }: { configured: boolean }) {
  const router = useRouter()
  const reducedMotion = useReducedMotion()
  const [showPassword, setShowPassword] = useState(false)
  const [sound, setSound] = useState(true)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setLoading(true)
    let audio: AudioContext | undefined
    if (sound) {
      try {
        audio = new AudioContext()
        void audio.resume()
      } catch {
        audio = undefined
      }
    }
    try {
      const [result] = await Promise.all([
        signIn(new FormData(event.currentTarget)),
        new Promise(resolve => setTimeout(resolve, reducedMotion ? 200 : 1200)),
      ])
      if (result.error) {
        setError(result.error)
        void audio?.close()
        setLoading(false)
        return
      }
      if (audio) {
        const oscillator = audio.createOscillator()
        const gain = audio.createGain()
        oscillator.type = 'sine'
        oscillator.frequency.setValueAtTime(523.25, audio.currentTime)
        oscillator.frequency.exponentialRampToValueAtTime(783.99, audio.currentTime + 0.16)
        gain.gain.setValueAtTime(0.0001, audio.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.08, audio.currentTime + 0.03)
        gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.32)
        oscillator.connect(gain)
        gain.connect(audio.destination)
        oscillator.start()
        oscillator.stop(audio.currentTime + 0.33)
        oscillator.onended = () => { void audio?.close() }
      }
      router.push('/admin')
      router.refresh()
    } catch {
      void audio?.close()
      setError('No se pudo iniciar sesión. Inténtalo de nuevo.')
      setLoading(false)
    }
  }

  return <main className="min-h-screen bg-background text-foreground lg:flex">
    <section className="relative flex min-h-64 flex-col justify-between overflow-hidden bg-foreground p-6 text-background sm:p-10 lg:min-h-screen lg:w-1/2 lg:p-14">
      <img src="/img/admin-paisaje.png" alt="" className="absolute inset-0 h-full w-full object-cover opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/30 to-foreground/30" />
      <div className="relative flex items-center justify-between"><Link href="/" className="flex items-center gap-3 font-display text-2xl font-bold"><span className="grid size-11 place-items-center rounded-xl bg-background text-foreground">H</span> El Hato</Link><span className="rounded-full border border-background/50 px-4 py-2 text-xs font-semibold uppercase tracking-widest">Gestión de granja</span></div>
      <motion.div initial={reducedMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="relative mt-20 max-w-xl lg:mb-8"><p className="mb-4 flex items-center gap-2 text-sm font-medium"><Leaf size={17}/> Hecho para quienes hacen crecer</p><h1 className="text-balance font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">Todo lo que cuidas, en un solo lugar.</h1><p className="mt-5 max-w-md text-pretty text-base leading-relaxed text-background/85">Tu granja tiene muchas historias. Aquí puedes verlas crecer, cada día.</p></motion.div>
    </section>
    <section className="flex flex-1 flex-col px-6 py-8 sm:px-12 lg:px-16 lg:py-12"><div className="flex items-center justify-between"><Link href="/sistema" className="flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"><ArrowLeft size={16}/> Volver al catálogo</Link><button type="button" onClick={() => setSound(!sound)} aria-label={sound ? 'Desactivar sonido de bienvenida' : 'Activar sonido de bienvenida'} aria-pressed={sound} className="rounded-full border border-border p-3 text-muted-foreground hover:text-foreground">{sound ? <Volume2 size={18}/> : <VolumeX size={18}/>}</button></div>
      <motion.div initial={reducedMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: reducedMotion ? 0 : 0.12 }} className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-16"><p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-primary">Panel administrativo</p><h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">Qué bueno verte.</h2><p className="mt-4 text-base leading-relaxed text-muted-foreground">Ingresa para continuar al espacio de tu granja.</p>
        <form onSubmit={handleSubmit} className="mt-10 flex flex-col gap-5"><label className="flex flex-col gap-2 text-sm font-semibold" htmlFor="email">Correo electrónico<span className="flex items-center gap-3 rounded-xl border border-input bg-card px-4 text-muted-foreground focus-within:ring-2 focus-within:ring-ring"><Mail size={18}/><input id="email" name="email" type="email" autoComplete="username" defaultValue="Grupo7@granja.com" placeholder="nombre@granja.com" required maxLength={254} className="w-full bg-transparent py-4 text-foreground outline-none placeholder:text-muted-foreground"/></span></label><label className="flex flex-col gap-2 text-sm font-semibold" htmlFor="password">Contraseña<span className="flex items-center gap-3 rounded-xl border border-input bg-card px-4 text-muted-foreground focus-within:ring-2 focus-within:ring-ring"><LockKeyhole size={18}/><input id="password" name="password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" placeholder="Tu contraseña" required maxLength={256} className="w-full bg-transparent py-4 text-foreground outline-none placeholder:text-muted-foreground"/><button type="button" aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'} onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}</button></span></label>
          {!configured && <p className="rounded-xl bg-secondary p-4 text-sm leading-relaxed text-secondary-foreground">El acceso de demostración necesita configurarse antes de entrar.</p>}
          {error && <p role="alert" className="text-sm font-medium text-destructive">{error}</p>}
          {loading && <div role="status" className="flex items-center justify-center gap-3 rounded-xl bg-secondary p-4 text-sm font-semibold text-primary"><span aria-hidden="true" className="size-7 animate-spin rounded-full border-4 border-primary/20 border-t-primary motion-reduce:animate-none"/>Preparando tu espacio...</div>}
          <button type="submit" disabled={loading || !configured} className="flex min-h-14 items-center justify-center gap-3 rounded-xl bg-primary px-6 py-4 text-sm font-bold text-primary-foreground transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:transition-none">{loading ? 'Ingresando...' : <>Entrar a mi granja <ArrowRight size={18}/></>}</button>
        </form><p className="mt-8 text-sm leading-relaxed text-muted-foreground">Una demostración para conocer El Hato. El catálogo permanece abierto para todos.</p>
      </motion.div><p className="text-xs text-muted-foreground">El Hato · Un lugar para crecer.</p>
    </section>
  </main>
}
