import 'server-only'

import { createHash, createHmac, timingSafeEqual } from 'node:crypto'
import { cookies } from 'next/headers'

const cookieName = 'el-hato-demo-session'
const sessionDuration = 60 * 60 * 8
const adminEmail = 'grupo7@granja.com'

function settings() {
  const password = process.env.ADMIN_INITIAL_PASSWORD
  const secret = process.env.DEMO_SESSION_SECRET
  if (process.env.NODE_ENV !== 'development' || !password || !secret || secret.length < 32) return null
  return { password, secret }
}

function signature(value: string, secret: string) {
  return createHmac('sha256', secret).update(`${adminEmail}:${value}`).digest('base64url')
}

function sameValue(a: string, b: string) {
  const hashA = createHash('sha256').update(a).digest()
  const hashB = createHash('sha256').update(b).digest()
  return timingSafeEqual(hashA, hashB)
}

export function demoAuthConfigured() {
  return settings() !== null
}

export async function startDemoSession(email: string, password: string) {
  const config = settings()
  if (!config || email.length > 254 || password.length > 256) return false
  if (!sameValue(email.trim().toLowerCase(), adminEmail) || !sameValue(password, config.password)) return false
  const expires = String(Math.floor(Date.now() / 1000) + sessionDuration)
  const token = `${expires}.${signature(expires, config.secret)}`
  const store = await cookies()
  store.set(cookieName, token, { httpOnly: true, secure: true, sameSite: 'none', path: '/', maxAge: sessionDuration })
  return true
}

export async function hasDemoSession() {
  const config = settings()
  if (!config) return false
  const token = (await cookies()).get(cookieName)?.value
  if (!token) return false
  const parts = token.split('.')
  if (parts.length !== 2 || !/^\d{10}$/.test(parts[0]) || !parts[1]) return false
  const expires = Number(parts[0])
  if (expires <= Math.floor(Date.now() / 1000)) return false
  return sameValue(parts[1], signature(parts[0], config.secret))
}

export async function endDemoSession() {
  const store = await cookies()
  store.delete(cookieName)
}
