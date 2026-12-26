import type { NextRequest } from 'next/server'
import { getSessionToken } from '@entities/auth/server'
import { emailSyncDirectionSchema, syncEmailsResponseSchema } from '@entities/email'
import { backendFetch, googleIntegrationEnabled, privateJson, sameOrigin, withErrorHandler } from '@shared/api/server'
import { emailsFailure } from './getEmails'

export const syncEmails = withErrorHandler('emails sync', async (request: NextRequest) => {
  if (!sameOrigin(request)) return privateJson({ message: 'Invalid request origin.' }, 403)
  if (!googleIntegrationEnabled()) return privateJson({ code: 'GOOGLE_UNAVAILABLE' }, 503)
  const token = await getSessionToken()
  if (!token) return privateJson({ code: 'SESSION_EXPIRED' }, 401)
  const direction = emailSyncDirectionSchema.safeParse(request.nextUrl.searchParams.get('direction'))
  if (!direction.success) return privateJson({ code: 'VALIDATION_ERROR' }, 400)
  const response = await backendFetch(`/integrations/google/emails/sync?direction=${direction.data}`, {
    method: 'POST', headers: { Authorization: `Bearer ${token}` }
  }, 60_000)
  if (!response.ok) return emailsFailure(response)
  return privateJson(syncEmailsResponseSchema.parse(await response.json()))
})
