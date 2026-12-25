import 'server-only'
import { getSessionToken } from '@entities/auth/server'
import { backendUrl } from '@shared/api/server'
import { accountApi } from '@entities/account'

export const getAccoutServer = async () => {
  const accessToken = await getSessionToken()

  if (!accessToken) {
    return null
  }

  try {
    const { data } = await accountApi.getAccount({ baseURL: backendUrl('/api/user'), headers: { Authorization: `Bearer ${accessToken}` } })

    return data
  } catch {
    return null
  }
}
