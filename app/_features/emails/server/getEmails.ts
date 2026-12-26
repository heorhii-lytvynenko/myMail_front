import type { NextRequest } from 'next/server'
import { clearSession, getSessionToken } from '@entities/auth/server'
import { emailListParams, emailListResponseSchema } from '@entities/email'
import { backendFetch, clearGoogleTransaction, googleIntegrationEnabled, privateJson, retryAfter, withErrorHandler } from '@shared/api/server'
import { toSearchString } from '@shared/lib/utils'

const FAILURE_CODES: Record<number, string> = {
  400: 'VALIDATION_ERROR',
  403: 'FORBIDDEN',
  404: 'GOOGLE_DISCONNECTED',
  409: 'GOOGLE_RECONNECT_REQUIRED',
  429: 'RATE_LIMITED',
  503: 'GOOGLE_UNAVAILABLE'
}

export function emailsFailure(response: Response) {
  if (response.status === 401) return clearGoogleTransaction(clearSession(privateJson({ code: 'SESSION_EXPIRED' }, 401)))
  const code = FAILURE_CODES[response.status]
  // Only fixed codes reach the browser, never backend descriptions.
  return code ? privateJson({ code }, response.status, retryAfter(response)) : privateJson({ code: 'GOOGLE_UNAVAILABLE' }, 502)
}

export const getEmails = withErrorHandler('emails', async (request: NextRequest) => {
  if (!googleIntegrationEnabled()) return privateJson({ code: 'GOOGLE_UNAVAILABLE' }, 503)
  const token = await getSessionToken()
  if (!token) return privateJson({ code: 'SESSION_EXPIRED' }, 401)
  const query = toSearchString(emailListParams.Schema.parse(Object.fromEntries(request.nextUrl.searchParams)))
  const response = await backendFetch(`/integrations/google/emails${query ? `?${query}` : ''}`, { headers: { Authorization: `Bearer ${token}` } })
  if (!response.ok) return emailsFailure(response)
  return privateJson(emailListResponseSchema.parse(await response.json()))
})
