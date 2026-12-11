import { NextResponse, type NextRequest } from 'next/server'
import { endDemoSession } from '@/lib/demo-auth'

export async function POST(request: NextRequest) {
  const origin = request.headers.get('origin')
  if (!origin || origin !== request.nextUrl.origin) {
    return new NextResponse(null, { status: 403 })
  }

  await endDemoSession()
  return new NextResponse(null, { status: 204 })
}
