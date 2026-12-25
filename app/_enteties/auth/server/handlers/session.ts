import { getCurrentUser, clearSession } from '..'
import { privateJson, serviceFailure } from 'app/_enteties/http/server'
import { clearGoogleTransaction } from 'app/_enteties/google-integration/server'

export async function GET() {
  try {
    const user = await getCurrentUser()
    // Only expire sessions already rejected by the authentication service.
    return user ? privateJson({ user }) : clearGoogleTransaction(clearSession(privateJson({ code: 'SESSION_EXPIRED' }, 401)))
  } catch (error) {
    return serviceFailure(error)
  }
}
