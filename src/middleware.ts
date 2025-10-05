import { NextResponse, NextRequest } from 'next/server'
import { getToken } from 'next-auth/jwt'

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname

  // Consider auth pages as public; everything else requires auth
  const lowerPath = pathname.toLowerCase()
  const isAuthPage = lowerPath === '/login' || lowerPath === '/register'

  // Get the token from the request
  const token = await getToken({ 
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
    cookieName: process.env.NODE_ENV === 'production' 
      ? '__Secure-next-auth.session-token' 
      : 'next-auth.session-token'
  })
  // Treat as authenticated only if access token fields exist (safe type checks)
  const tokenObj = token as Record<string, unknown> | null
  const hasToken = typeof (tokenObj?.token) === 'string'
  const hasAccessToken = typeof (tokenObj?.accessToken) === 'string'
  const isAuthenticated = hasToken || hasAccessToken

  // If not authenticated and not on an auth page, redirect to login
  if (!isAuthenticated && !isAuthPage) {
    const loginUrl = new URL('/Login', request.url)
    loginUrl.searchParams.set('callbackUrl', pathname)
    return NextResponse.redirect(loginUrl)
  }

  // If authenticated and on an auth page, redirect to home or callback
  if (isAuthenticated && isAuthPage) {
    const callbackUrl = request.nextUrl.searchParams.get('callbackUrl')
    return NextResponse.redirect(new URL(callbackUrl || '/', request.url))
  }

  // Allow the request to continue
  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.png$|.*\\.jpg$|.*\\.jpeg$|.*\\.svg$|.*\\.webp$).*)',
  ],
}
