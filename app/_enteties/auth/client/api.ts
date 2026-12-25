'use client'

import { okSchema, requestJson } from 'app/_enteties/http/client'

export function authenticate(mode: 'login' | 'register', credentials: {
  email: string
  password: string
  confirmPassword?: string
}) {
  return requestJson(`/api/auth/${mode}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials)
  }, okSchema)
}

export function logout() {
  return requestJson('/api/auth/logout', { method: 'POST' }, okSchema)
}

export function getSessionStatus(signal: AbortSignal) {
  return fetch('/api/auth/session', { cache: 'no-store', signal })
}
