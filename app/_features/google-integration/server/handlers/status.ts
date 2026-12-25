import { backendFetch, googleIntegrationEnabled, privateJson, withErrorHandler } from '@shared/api/server'
import { getSessionToken } from '@entities/auth/server'
import { googleStatusSchema } from '@entities/google-integration'
import { googleFailure } from '../errors'

export const getGoogleStatus = withErrorHandler('google status', async () => {
  if (!googleIntegrationEnabled()) return privateJson({ code: 'GOOGLE_UNAVAILABLE' }, 503)
  const token = await getSessionToken()
  if (!token) return privateJson({ code: 'SESSION_EXPIRED' }, 401)
  const response = await backendFetch('/integrations/google/status', { headers: { Authorization: `Bearer ${token}` } })
  if (!response.ok) return googleFailure(response)
  return privateJson(googleStatusSchema.parse(await response.json()))
})
