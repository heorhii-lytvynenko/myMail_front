import { NextRequest, NextResponse } from 'next/server'
import { defaultLocale, isLocale } from './i18n/locales'

// Locale routing only. Authorization remains in server pages and API handlers.
export function proxy(request: NextRequest) {
  const segment = request.nextUrl.pathname.split('/')[1]
  const headers = new Headers(request.headers)
  if (isLocale(segment)) {
    headers.set('x-mymail-locale', segment)
    return NextResponse.next({ request: { headers } })
  }

  // "/login" shows app/[locale]/login in English and keeps its URL.
  headers.set('x-mymail-locale', defaultLocale)
  const url = request.nextUrl.clone()
  url.pathname = `/${defaultLocale}${url.pathname === '/' ? '' : url.pathname}`
  return NextResponse.rewrite(url, { request: { headers } })
}

export const config = { matcher: ['/((?!api|_next/static|_next/image|.*\\..*).*)'] }
