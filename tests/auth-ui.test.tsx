// @vitest-environment jsdom
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { act, cleanup, fireEvent, screen, waitFor } from '@testing-library/react'
import { renderToString } from 'react-dom/server'
import { hydrateRoot } from 'react-dom/client'
import { NextIntlClientProvider } from 'next-intl'
import en from '../messages/en.json'
import userEvent from '@testing-library/user-event'
import '@testing-library/jest-dom/vitest'
import { AuthForm } from '../app/_features/auth/ui/AuthForm'
import { ConnectGoogleButton } from '../app/_features/google-integration/ui/ConnectGoogleButton'
import { LogoutButton } from '../app/_features/auth/ui/LogoutButton'
import { GMAIL_SCOPE } from '../app/_features/google-integration/contracts'
import { AccountDashboard } from '../app/_features/dashboard/ui/AccountDashboard'
import { WorkspaceLayout } from '../app/_features/workspace/ui/WorkspaceLayout'
import { AccountFailure } from '../app/_features/auth/ui/AccountFailure'
import { renderWithIntl as render } from './render'

const navigation = vi.hoisted(() => ({ replace: vi.fn(), refresh: vi.fn(), pathname: '/' }))
vi.mock('next/navigation', () => ({ useRouter: () => navigation, usePathname: () => navigation.pathname }))
const fetchMock = vi.fn<typeof fetch>()
beforeEach(() => { vi.stubGlobal('fetch', fetchMock); fetchMock.mockReset(); navigation.replace.mockReset(); navigation.refresh.mockReset(); navigation.pathname = '/' })
afterEach(() => { cleanup(); vi.unstubAllGlobals() })

it.each(['login', 'register'] as const)('renders one complete %s form with masked passwords', mode => {
  const { container } = render(<AuthForm mode={mode} />)
  expect(screen.getAllByRole('main')).toHaveLength(1)
  expect(container.querySelectorAll('form')).toHaveLength(1)
  expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
  expect(screen.getByLabelText('Email')).toBeRequired()
  expect(screen.getByLabelText('Password', { exact: true })).toHaveAttribute('type', 'password')
  if (mode === 'register') {
    expect(screen.getByLabelText('Confirm password')).toHaveAttribute('type', 'password')
    expect(screen.getByLabelText('Password', { exact: true })).toHaveAccessibleDescription('Use at least 8 characters. Spaces are preserved.')
  } else {
    expect(screen.queryByLabelText('Confirm password')).toBeNull()
  }
})

it('announces field-specific registration errors and focuses the first invalid input', async () => {
  render(<AuthForm mode="register" />)
  fireEvent.submit(screen.getByRole('button', { name: 'Create account' }).closest('form')!)
  expect(await screen.findByText('Enter a valid email address.')).toBeVisible()
  expect(screen.getByLabelText('Email')).toHaveFocus()
  expect(screen.getByLabelText('Password', { exact: true })).toHaveAttribute('aria-invalid', 'true')
  expect(screen.getByLabelText('Email')).toHaveAccessibleDescription('Enter a valid email address.')
  expect(fetchMock).not.toHaveBeenCalled()
})
it('allows registration after correcting a mismatched confirmation', async () => {
  fetchMock.mockResolvedValue(Response.json({ ok: true }))
  render(<AuthForm mode='register' />)
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'review@example.com' } })
  fireEvent.change(screen.getByLabelText('Password', { exact: true }), { target: { value: 'long-password' } })
  fireEvent.change(screen.getByLabelText('Confirm password'), { target: { value: 'different-password' } })
  const form = screen.getByRole('button', { name: 'Create account' }).closest('form')!
  fireEvent.submit(form)
  expect(await screen.findByText('Passwords do not match.')).toBeVisible()
  expect(screen.getByLabelText('Confirm password')).toHaveFocus()
  expect(fetchMock).not.toHaveBeenCalled()
  fireEvent.change(screen.getByLabelText('Confirm password'), { target: { value: 'long-password' } })
  fireEvent.submit(form)
  await waitFor(() => expect(navigation.replace).toHaveBeenCalledWith('/'))
  expect(fetchMock).toHaveBeenCalledTimes(1)
  expect(fetchMock.mock.calls[0][0]).toBe('/api/auth/register')
})
it('preserves locale and prevents simultaneous login submissions', async () => {
  let finish!: (value: Response) => void
  fetchMock.mockReturnValue(new Promise(resolve => { finish = resolve }))
  render(<AuthForm mode="login" locale="pl" />, 'pl')
  fireEvent.change(screen.getByLabelText('E-mail'), { target: { value: 'review@example.com' } })
  fireEvent.change(screen.getByLabelText('Hasło'), { target: { value: ' password ' } })
  const form = screen.getByRole('button', { name: 'Zaloguj się' }).closest('form')!
  fireEvent.submit(form); fireEvent.submit(form)
  expect(fetchMock).toHaveBeenCalledTimes(1)
  expect(screen.getByRole('button', { name: 'Proszę czekać…' })).toBeDisabled()
  expect(screen.getByLabelText('E-mail')).toBeDisabled()
  expect(screen.getByLabelText('Hasło')).toBeDisabled()
  finish(Response.json({ ok: true }))
  await waitFor(() => expect(navigation.replace).toHaveBeenCalledWith('/pl'))
  expect(JSON.parse(fetchMock.mock.calls[0][1]!.body as string).password).toBe(' password ')
})
it('recovers submission state and announces invalid credentials', async () => {
  fetchMock.mockResolvedValue(Response.json({ code: 'INVALID_CREDENTIALS' }, { status: 401 }))
  const user = userEvent.setup()
  render(<AuthForm mode="login" />)
  await user.type(screen.getByLabelText('Email'), 'review@example.com')
  await user.type(screen.getByLabelText('Password'), 'wrong-password')
  await user.click(screen.getByRole('button', { name: 'Log in' }))
  expect(await screen.findByRole('alert')).toHaveTextContent('Incorrect email or password.')
  expect(screen.getByRole('alert')).toHaveFocus()
  expect(screen.getByRole('button', { name: 'Log in' })).toBeEnabled()
})
it('uses the shared error screen to retry loading the account', async () => {
  const retry = vi.fn()
  render(<AccountFailure retry={retry} />)
  expect(screen.getByRole('heading', { level: 1, name: 'Your account' })).toBeVisible()
  expect(screen.getByRole('alert')).toHaveTextContent('We could not load your account.')
  await userEvent.setup().click(screen.getByRole('button', { name: 'Try again' }))
  expect(retry).toHaveBeenCalledTimes(1)
  expect(screen.getByRole('button', { name: 'Log out' })).toBeEnabled()
})
it('does not expose an arbitrary error body when the service is unavailable', async () => {
  fetchMock.mockResolvedValue(new Response('upstream internal secret', { status: 502 }))
  render(<AuthForm mode="login" />)
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'review@example.com' } })
  fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'password' } })
  fireEvent.submit(screen.getByRole('button', { name: 'Log in' }).closest('form')!)
  expect(await screen.findByRole('alert')).toHaveTextContent('temporarily unavailable')
  expect(screen.queryByText('upstream internal secret')).toBeNull()
})
it('keeps Gmail disabled without making backend requests', () => {
  render(<ConnectGoogleButton enabled={false} />)
  expect(screen.getByRole('status')).toHaveTextContent('Unavailable')
  expect(fetchMock).not.toHaveBeenCalled()
})
it('uses backend status rather than a success query parameter to claim a connection', async () => {
  fetchMock.mockResolvedValue(Response.json({ status: 'disconnected' }))
  render(<ConnectGoogleButton enabled result="connected" />)
  expect(await screen.findByText('No Gmail account is connected.')).toBeVisible()
  expect(screen.queryByText('Gmail is connected.')).toBeNull()
})
it('shows a cancellation outcome and actual connection status', async () => {
  fetchMock.mockResolvedValue(Response.json({ status: 'disconnected' }))
  render(<ConnectGoogleButton enabled result="cancelled" />)
  expect(screen.getByText(/Google connection was cancelled/)).toHaveAttribute('role', 'status')
  expect(await screen.findByRole('button', { name: 'Connect Google' })).toBeEnabled()
})
it('shows reconnect and disconnect actions for revoked Gmail permissions', async () => {
  fetchMock.mockResolvedValue(Response.json({ status: 'reconnect_required', email: 'gmail@example.com', scopes: [] }))
  render(<ConnectGoogleButton enabled />)
  expect(await screen.findByRole('button', { name: 'Reconnect Google' })).toBeEnabled()
  expect(screen.getByRole('button', { name: 'Disconnect Gmail' })).toBeEnabled()
})
it('updates the connection only after successful disconnection', async () => {
  fetchMock.mockResolvedValueOnce(Response.json({ status: 'connected', email: 'gmail@example.com', scopes: [GMAIL_SCOPE] }))
  fetchMock.mockResolvedValueOnce(Response.json({ ok: true }))
  render(<ConnectGoogleButton enabled />)
  const button = await screen.findByRole('button', { name: 'Disconnect Gmail' })
  await userEvent.setup().click(button)
  expect(await screen.findByText('Gmail has been disconnected.')).toBeVisible()
  expect(screen.getByText('No Gmail account is connected.')).toBeVisible()
})
it('logs out through the same-origin endpoint and preserves locale', async () => {
  fetchMock.mockResolvedValue(Response.json({ ok: true }))
  render(<LogoutButton locale="pl" />, 'pl')
  await userEvent.setup().click(screen.getByRole('button', { name: 'Wyloguj się' }))
  await waitFor(() => expect(navigation.replace).toHaveBeenCalledWith('/pl/login'))
  expect(fetchMock.mock.calls[0][0]).toBe('/api/auth/logout')
})

it('shows the signed-in account and a disabled Google action while integration is unavailable', () => {
  render(<AccountDashboard email="review@example.com" googleEnabled={false} />)
  expect(screen.queryByRole('complementary')).not.toBeInTheDocument()
  expect(screen.getByRole('heading', { name: 'Dashboard' })).toBeVisible()
  expect(screen.getByText('review@example.com')).toBeVisible()
  expect(screen.getByRole('button', { name: 'Connect Google' })).toBeDisabled()
  expect(fetchMock).not.toHaveBeenCalled()
})

it('localizes the shared workspace and preserves root navigation', async () => {
  fetchMock.mockResolvedValue(Response.json({ status: 'disconnected' }))
  navigation.pathname = '/pl'
  render(<WorkspaceLayout locale="pl"><AccountDashboard email="review@example.com" locale="pl" googleEnabled /></WorkspaceLayout>, 'pl')
  expect(screen.getAllByRole('complementary')).toHaveLength(1)
  expect(screen.getByRole('heading', { name: 'Pulpit' })).toBeVisible()
  expect(screen.getByRole('link', { name: 'Pulpit' })).toHaveAttribute('href', '/pl')
  expect(screen.getByRole('link', { name: 'Pulpit' })).toHaveAttribute('aria-current', 'page')
  expect(screen.getByRole('link', { name: 'Wiadomo\u015bci' })).toHaveAttribute('href', '/pl/emails')
  expect(await screen.findByRole('button', { name: 'Połącz Google' })).toBeEnabled()
})

it('retries a failed connection status check and restores the connect action', async () => {
  fetchMock.mockResolvedValueOnce(Response.json({ code: 'SERVICE_UNAVAILABLE' }, { status: 503 }))
  fetchMock.mockResolvedValueOnce(Response.json({ status: 'disconnected' }))
  render(<ConnectGoogleButton enabled />)
  expect(await screen.findByRole('alert')).toHaveTextContent('We could not check your Gmail connection.')
  await userEvent.setup().click(screen.getByRole('button', { name: 'Try again' }))
  expect(await screen.findByRole('button', { name: 'Connect Google' })).toBeEnabled()
  expect(screen.queryByRole('alert')).toBeNull()
})

it('rejects an unexpected authorization destination and restores the connect button', async () => {
  fetchMock.mockResolvedValueOnce(Response.json({ status: 'disconnected' }))
  fetchMock.mockResolvedValueOnce(Response.json({ url: 'https://attacker.example/authorize' }))
  render(<ConnectGoogleButton enabled />)
  await userEvent.setup().click(await screen.findByRole('button', { name: 'Connect Google' }))
  expect(await screen.findByRole('alert')).toHaveTextContent('We could not check your Gmail connection.')
  expect(screen.getByRole('button', { name: 'Connect Google' })).toBeEnabled()
  expect(fetchMock.mock.calls[1][0]).toBe('/api/integrations/google/connect')
  expect(fetchMock.mock.calls[1][1]).toMatchObject({ method: 'POST', credentials: 'same-origin' })
})

it('returns an expired Google session to the localized login page', async () => {
  fetchMock.mockResolvedValue(Response.json({ code: 'SESSION_EXPIRED' }, { status: 401 }))
  render(<ConnectGoogleButton locale="ua" enabled />, 'ua')
  await waitFor(() => expect(navigation.replace).toHaveBeenCalledWith('/ua/login?reason=session-expired'))
})

it('shows a connected account without claiming unreported email or permissions', async () => {
  fetchMock.mockResolvedValue(Response.json({ status: 'connected', email: null }))
  render(<ConnectGoogleButton enabled />)
  expect(await screen.findByRole('button', { name: 'Disconnect Gmail' })).toBeEnabled()
  expect(screen.getByText('Email address unavailable')).toBeVisible()
  expect(screen.queryByText('Read-only Gmail access')).toBeNull()
  expect(screen.queryByRole('button', { name: 'Connect Google' })).toBeNull()
})

it('explains a pending backend disconnection without exposing provider details', async () => {
  fetchMock.mockResolvedValueOnce(Response.json({ status: 'disconnected' }))
  fetchMock.mockResolvedValueOnce(Response.json({ code: 'DISCONNECT_PENDING' }, { status: 409 }))
  render(<ConnectGoogleButton enabled />)
  await userEvent.setup().click(await screen.findByRole('button', { name: 'Connect Google' }))
  expect(await screen.findByRole('alert')).toHaveTextContent('Gmail disconnection is still being completed.')
  expect(screen.getByRole('button', { name: 'Connect Google' })).toBeEnabled()
})

it('marks Emails active when the URL is /emails', () => {
  navigation.pathname = '/emails'
  render(<WorkspaceLayout><h1>Emails page</h1></WorkspaceLayout>)
  expect(screen.getByRole('link', { name: 'Emails' })).toHaveAttribute('href', '/emails')
  expect(screen.getByRole('link', { name: 'Emails' })).toHaveAttribute('aria-current', 'page')
  expect(screen.getByRole('link', { name: 'Dashboard' })).not.toHaveAttribute('aria-current')
  expect(screen.getAllByRole('main')).toHaveLength(1)
})

it('hydrates the dashboard loading state without duplicating the shared sidebar', async () => {
  fetchMock.mockReturnValue(new Promise<Response>(() => {}))
  const ui = <NextIntlClientProvider locale='en' messages={en} timeZone='UTC'>
    <WorkspaceLayout><AccountDashboard email='review@example.com' googleEnabled /></WorkspaceLayout>
  </NextIntlClientProvider>
  const container = document.createElement('div')
  container.innerHTML = renderToString(ui)
  document.body.appendChild(container)
  const onRecoverableError = vi.fn()
  let root!: ReturnType<typeof hydrateRoot>
  try {
    await act(async () => { root = hydrateRoot(container, ui, { onRecoverableError }) })
    expect(onRecoverableError).not.toHaveBeenCalled()
    expect(container.querySelectorAll('aside')).toHaveLength(1)
    expect(container.querySelector('[aria-labelledby="gmail-title"]')).toHaveAttribute('aria-busy', 'true')
  } finally {
    if (root) await act(async () => root.unmount())
    container.remove()
  }
})
