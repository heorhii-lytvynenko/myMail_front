import 'server-only'
import type { NextResponse } from 'next/server'

export function cookieOptions() {
  return { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax' as const, path: '/' }
}

export function googleCookieName() {
  return process.env.NODE_ENV === 'production' ? '__Host-mymail_google_oauth' : 'mymail_google_oauth'
}

export function clearGoogleTransaction(response: NextResponse) {
  response.cookies.set(googleCookieName(), '', { ...cookieOptions(), maxAge: 0 })
  return response
}
