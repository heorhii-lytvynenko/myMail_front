import 'server-only'
import { getSessionToken } from '@entities/auth/server'
import { backendUrl } from '@shared/api/server'
import { onboardingApi } from '../api'

export const getOnboardingStateServer = async () => {
  const accessToken = await getSessionToken()

  if (!accessToken) {
    return null
  }

  try {
    const { data } = await onboardingApi.getState({ baseURL: backendUrl('/api/user'), headers: { Authorization: `Bearer ${accessToken}` } })

    return data
  } catch {
    return null
  }
}
