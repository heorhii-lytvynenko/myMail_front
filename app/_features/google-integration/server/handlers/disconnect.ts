import type { NextRequest } from 'next/server'
import { backendFetch, clearGoogleTransaction, googleIntegrationEnabled, privateJson, sameOrigin, withErrorHandler } from '@shared/api/server'
import { getSessionToken } from '@entities/auth/server'
import { googleFailure } from '../errors'

export const disconnectGoogle = withErrorHandler('google disconnect', async (request: NextRequest) => {
  if (!sameOrigin(request)) return privateJson({ message: 'Invalid request origin.' }, 403)
  if (!googleIntegrationEnabled()) return privateJson({ code: 'GOOGLE_UNAVAILABLE' }, 503)
  const token = await getSessionToken()
  if (!token) return privateJson({ code: 'SESSION_EXPIRED' }, 401)
  const response = await backendFetch('/integrations/google', { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } })
  if (response.status !== 204) return googleFailure(response)
  return clearGoogleTransaction(privateJson({ ok: true }))
})
