import { googleIntegrationEnabled, backendFetch, privateJson, serviceFailure } from 'app/_enteties/http/server'
import { getSessionToken } from 'app/_enteties/auth/server'
import { googleStatusSchema } from '../..'
import { googleFailure } from '..'

export async function GET() {
  if (!googleIntegrationEnabled()) return privateJson({ code: 'GOOGLE_UNAVAILABLE' }, 503)
  const token = await getSessionToken()
  if (!token) return privateJson({ code: 'SESSION_EXPIRED' }, 401)
  try {
    const response = await backendFetch('/integrations/google/status', { headers: { Authorization: `Bearer ${token}` } })
    if (!response.ok) return googleFailure(response)
    return privateJson(googleStatusSchema.parse(await response.json()))
  } catch (error) { return serviceFailure(error) }
}
