import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { NextRequest } from 'next/server'
import { getEmails } from '@features/emails/server'

const origin = 'https://frontend.example'
const backend = 'https://backend.example'
const page = { size: 10, number: 1, totalElements: 12, totalPages: 2 }

const cookieJar = vi.hoisted(() => new Map<string, string>())
vi.mock('next/headers', () => ({
  cookies: async () => ({ get: (name: string) => cookieJar.has(name) ? { value: cookieJar.get(name) } : undefined })
}))
const fetchMock = vi.fn<typeof fetch>()

function get(query = '') {
  return getEmails(new NextRequest(`${origin}/api/user/emails${query}`))
}

beforeEach(() => {
  vi.stubEnv('NODE_ENV', 'production')
  vi.stubEnv('BACKEND_URL', backend)
  vi.stubEnv('GOOGLE_INTEGRATION_ENABLED', 'true')
  vi.stubGlobal('fetch', fetchMock)
  vi.spyOn(console, 'error').mockImplementation(() => {})
  fetchMock.mockReset()
  cookieJar.clear()
  cookieJar.set('mymail_session', 'session-token')
})
afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals() })

it('returns one page of emails in the backend format', async () => {
  const email = { id: 'mail-1', threadId: 't', from: 'a@example.com', to: null, subject: 'Hi', receivedAt: '2026-12-25T10:00:00.123456Z' }
  fetchMock.mockResolvedValue(Response.json({ content: [{ ...email, secret: 'hidden' }], page }))
  const response = await get('?page=1&size=10&sort=receivedAt,desc&other=x')
  expect(await response.json()).toEqual({ content: [{ ...email, snippet: null }], page })
  const [url, options] = fetchMock.mock.calls[0]
  const sent = new URL(String(url))
  expect(sent.origin + sent.pathname).toBe(`${backend}/integrations/google/emails`)
  expect(Object.fromEntries(sent.searchParams)).toEqual({ page: '1', size: '10', sort: 'receivedAt,desc' })
  expect(new Headers(options?.headers).get('authorization')).toBe('Bearer session-token')
})

it('does not call the backend without a session or while disabled', async () => {
  cookieJar.clear()
  expect((await get()).status).toBe(401)
  vi.stubEnv('GOOGLE_INTEGRATION_ENABLED', 'false')
  expect((await get()).status).toBe(503)
  expect(fetchMock).not.toHaveBeenCalled()
})

it.each([
  [401, 401, 'SESSION_EXPIRED'],
  [404, 404, 'GOOGLE_DISCONNECTED'],
  [409, 409, 'GOOGLE_RECONNECT_REQUIRED'],
  [500, 502, 'GOOGLE_UNAVAILABLE']
])('turns backend status %i into a safe error', async (upstream, status, code) => {
  fetchMock.mockResolvedValue(Response.json({ message: 'private details' }, { status: upstream }))
  const response = await get()
  expect(response.status).toBe(status)
  expect(await response.json()).toEqual({ code })
})
