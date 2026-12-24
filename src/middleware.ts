import { NextResponse, type NextRequest } from 'next/server'
import { DEFAULT_LOCALE, isLocale } from '@/shared/i18n/locale'

const BYPASS_PREFIXES = ['/api', '/admin', '/_next', '/images', '/uploads', '/favicon', '/robots.txt', '/sitemap.xml', '/icon']

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (BYPASS_PREFIXES.some((prefix) => pathname.startsWith(prefix))) {
    return NextResponse.next()
  }

  // Allow files with extension (e.g. .png, .svg, .ico)
  if (/\.[a-zA-Z0-9]+$/.test(pathname)) {
    return NextResponse.next()
  }

  const firstSegment = pathname.split('/').filter(Boolean)[0]
  if (firstSegment && isLocale(firstSegment)) {
    return NextResponse.next()
  }

  const target = request.nextUrl.clone()
  target.pathname = pathname === '/' ? `/${DEFAULT_LOCALE}` : `/${DEFAULT_LOCALE}${pathname}`
  return NextResponse.redirect(target)
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
