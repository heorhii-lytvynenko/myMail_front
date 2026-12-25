import { clearSession, getCurrentUser } from '@entities/auth/server'
import { clearGoogleTransaction, privateJson, withErrorHandler } from '@shared/api/server'

export const getAuthSession = withErrorHandler('session', async () => {
  const user = await getCurrentUser()
  // Only expire sessions already rejected by the authentication service.
  return user ? privateJson({ user }) : clearGoogleTransaction(clearSession(privateJson({ code: 'SESSION_EXPIRED' }, 401)))
})
