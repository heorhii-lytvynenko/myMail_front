import { redirect } from 'next/navigation'
import type { AppLocale } from 'i18n/locales'
import { AuthForm, AccountFailure } from 'app/_features/auth/ui'
import { workspacePath } from '@shared/lib/navigation'
import { getAccountSession } from 'app/_enteties/auth/server'

export async function AuthPage({ mode, locale, reason }: { mode: 'login' | 'register'; locale?: AppLocale; reason?: string }) {
  const { token, user, error } = await getAccountSession()
  if (error) return <AccountFailure locale={locale} forbidden={error.status === 403} />
  if (user) redirect(workspacePath('dashboard', locale))
  return <AuthForm mode={mode} locale={locale} expired={!!token || reason === 'session-expired'} />
}
