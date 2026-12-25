import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { NextRequest } from 'next/server'
import { GMAIL_SCOPE } from '@entities/google-integration'
import { completeGoogleConnection, connectGoogle, disconnectGoogle, getGoogleStatus } from '@features/google-integration/server'
import { createPkce, sealTransaction, sessionBinding } from '@features/google-integration/server/oauth'
import { googleCookieName } from '@shared/api/server'

const origin = 'https://frontend.example'
const backend = 'https://backend.example'
const token = 'session-token'
const state = 's'.repeat(43)

const cookieJar = vi.hoisted(() => new Map<string, string>())
vi.mock('next/headers', () => ({
  cookies: async () => ({ get: (name: string) => cookieJar.has(name) ? { value: cookieJar.get(name) } : undefined })
}))
const fetchMock = vi.fn<typeof fetch>()

function post(requestOrigin = origin) {
  return new NextRequest(`${origin}/api/integrations/google`, { method: 'POST', headers: { Origin: requestOrigin }, body: '{"locale":"pl"}' })
}

function returnFromGoogle(query: string) {
  return completeGoogleConnection(new NextRequest(`${origin}/api/integrations/google/callback?${query}`))
}

function startTransaction(overrides = {}) {
  cookieJar.set(googleCookieName(), sealTransaction({
    state, verifier: createPkce().verifier, binding: sessionBinding(token), expiresAt: Date.now() + 60_000, locale: 'pl', ...overrides
  }))
}

beforeEach(() => {
  vi.stubEnv('NODE_ENV', 'production')
  vi.stubEnv('BACKEND_URL', backend)
  vi.stubEnv('FRONTEND_URL', origin)
  vi.stubEnv('GOOGLE_INTEGRATION_ENABLED', 'true')
  vi.stubEnv('GOOGLE_OAUTH_COOKIE_SECRET', Buffer.alloc(32, 7).toString('base64url'))
  vi.stubGlobal('fetch', fetchMock)
  vi.spyOn(console, 'error').mockImplementation(() => {})
  fetchMock.mockReset()
  cookieJar.clear()
  cookieJar.set('mymail_session', token)
})
afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals() })

it('starts a connection and returns the Google address', async () => {
  fetchMock.mockImplementation(async (_url, options) => {
    const { codeChallenge } = JSON.parse(options!.body as string)
    const query = new URLSearchParams({
      state, code_challenge: codeChallenge, code_challenge_method: 'S256', response_type: 'code', scope: GMAIL_SCOPE,
      client_id: 'client', redirect_uri: `${origin}/api/integrations/google/callback`
    })
    return Response.json({ authorizationUrl: `https://accounts.google.com/o/oauth2/v2/auth?${query}`, state, expiresIn: 600 })
  })
  const response = await connectGoogle(post())
  expect(response.status).toBe(200)
  expect((await response.json()).url).toContain('https://accounts.google.com/')
  expect(response.cookies.get(googleCookieName())).toMatchObject({ httpOnly: true, secure: true })
})

it('rejects an unsafe authorization address', async () => {
  fetchMock.mockResolvedValue(Response.json({ authorizationUrl: 'https://attacker.example', state, expiresIn: 600 }))
  expect((await connectGoogle(post())).status).toBe(502)
})

it('rejects requests from another site, without a session, or while disabled', async () => {
  expect((await connectGoogle(post('https://attacker.example'))).status).toBe(403)
  cookieJar.clear()
  expect((await connectGoogle(post())).status).toBe(401)
  vi.stubEnv('GOOGLE_INTEGRATION_ENABLED', 'false')
  expect((await connectGoogle(post())).status).toBe(503)
  expect(fetchMock).not.toHaveBeenCalled()
})

it('completes the connection and returns to the dashboard', async () => {
  startTransaction()
  fetchMock.mockResolvedValue(Response.json({ status: 'connected' }))
  const response = await returnFromGoogle(`code=google-code&state=${state}`)
  expect(response.headers.get('location')).toBe(`${origin}/pl?google=connected`)
  expect(fetchMock.mock.calls[0][0]).toBe(`${backend}/integrations/google/complete`)
})

it.each([
  ['a changed state', { state: 'x'.repeat(43) }],
  ['an expired transaction', { expiresAt: 0 }],
  ['another session', { binding: sessionBinding('another-session') }]
])('does not complete with %s', async (_name, overrides) => {
  startTransaction(overrides)
  const response = await returnFromGoogle(`code=google-code&state=${state}`)
  expect(response.headers.get('location')).toContain('google=invalid')
  expect(fetchMock).not.toHaveBeenCalled()
})

it('handles a cancelled connection', async () => {
  startTransaction()
  const response = await returnFromGoogle(`error=access_denied&state=${state}`)
  expect(response.headers.get('location')).toBe(`${origin}/pl?google=cancelled`)
})

it('returns the connection status and hides backend errors', async () => {
  fetchMock.mockResolvedValueOnce(Response.json({ status: 'disconnected', scopes: null, secret: 'hidden' }))
  expect(await (await getGoogleStatus()).json()).toEqual({ status: 'disconnected' })
  fetchMock.mockResolvedValueOnce(Response.json({ message: 'private details' }, { status: 503 }))
  const failure = await getGoogleStatus()
  expect(failure.status).toBe(503)
  expect(await failure.json()).toEqual({ code: 'GOOGLE_UNAVAILABLE' })
})

it('disconnects only when the backend confirms it', async () => {
  fetchMock.mockResolvedValueOnce(new Response(null, { status: 204 }))
  expect((await disconnectGoogle(post())).status).toBe(200)
  fetchMock.mockResolvedValueOnce(new Response(null, { status: 503 }))
  expect((await disconnectGoogle(post())).status).toBe(503)
})
