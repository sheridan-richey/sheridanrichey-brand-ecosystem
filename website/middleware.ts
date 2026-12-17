import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

/**
 * Vercel adds `Access-Control-Allow-Origin: *` on many HTML responses by default.
 * HTML documents do not need CORS; strip the header for navigational routes.
 * Static assets under `/_next` and `/_vercel` are excluded so CDN CORS can remain.
 */
export function middleware(_request: NextRequest) {
  const response = NextResponse.next()
  response.headers.delete('Access-Control-Allow-Origin')
  return response
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|_vercel|favicon\\.svg|.*\\.(?:js|css|woff2?|png|jpg|jpeg|gif|webp|svg|ico|xml|txt|json)$).*)',
  ],
}