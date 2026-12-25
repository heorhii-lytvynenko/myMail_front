import 'server-only'
import { unstable_rethrow } from 'next/navigation'
import type { NextResponse } from 'next/server'
import { ZodError } from 'zod'
import { serviceFailure } from './http'

// Never log request data, tokens or raw provider responses.
function logFailure(name: string, error: unknown) {
  const detail = error instanceof ZodError
    ? `Invalid response fields: ${error.issues.map(issue => issue.path.join('.') || '(root)').join(', ')}`
    : error instanceof Error ? `${error.name}: ${error.message}` : 'Unknown error'
  console.error(`[api] ${name} failed. ${detail}`)
}

/** Turns every unhandled error of an API route into one safe JSON response. */
export function withErrorHandler<TArgs extends unknown[]>(name: string, handler: (...args: TArgs) => Promise<NextResponse>) {
  return async (...args: TArgs): Promise<NextResponse> => {
    try {
      return await handler(...args)
    } catch (error) {
      unstable_rethrow(error)
      logFailure(name, error)
      return serviceFailure(error)
    }
  }
}
