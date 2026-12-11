'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export function AdminSessionLifecycle() {
  const router = useRouter()

  useEffect(() => {
    function onPageHide() {
      navigator.sendBeacon('/api/admin/logout')
    }

    function onPopState() {
      if (window.location.pathname === '/admin') return
      void fetch('/api/admin/logout', { method: 'POST', keepalive: true }).then(() => router.refresh())
    }

    window.addEventListener('pagehide', onPageHide)
    window.addEventListener('popstate', onPopState)
    return () => {
      window.removeEventListener('pagehide', onPageHide)
      window.removeEventListener('popstate', onPopState)
    }
  }, [router])

  return null
}
