import 'server-only'
import { cache } from 'react'
import { getCurrentUser, getSessionToken } from './session'
import { BackendError } from 'app/_enteties/http/server'

// Share the session lookup between the layout and page within one server render.
export const getAccountSession = cache(async () => {
  const token = await getSessionToken()
  try {
    return { token, user: token ? await getCurrentUser(token) : null, error: null }
  } catch (error) {
    if (error instanceof BackendError) return { token, user: null, error }
    throw error
  }
})
