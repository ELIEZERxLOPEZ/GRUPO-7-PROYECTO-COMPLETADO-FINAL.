import { redirect } from 'next/navigation'
import { DemoLogin } from '@/components/demo-login'
import { demoAuthConfigured, hasDemoSession } from '@/lib/demo-auth'

export default async function AccessPage() {
  if (await hasDemoSession()) redirect('/admin')
  return <DemoLogin configured={demoAuthConfigured()} />
}
