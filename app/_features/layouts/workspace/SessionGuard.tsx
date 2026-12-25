import type { ReactNode } from 'react'
import { redirect } from 'next/navigation'
import type { AppLocale } from 'i18n/locales'
import { authPath } from '@shared/lib/navigation'
import { getAccountSession } from 'app/_enteties/auth/server'
import { AccountFailure, SessionMonitor } from 'app/_features/auth/ui'

export async function SessionGuard({ children, locale }: { children: ReactNode; locale?: AppLocale }) {
  const { token, user, error } = await getAccountSession()
  if (error) return <AccountFailure locale={locale} forbidden={error.status === 403} />
  if (!user) redirect(`${authPath('login', locale)}${token ? '?reason=session-expired' : ''}`)

  return <>
    <SessionMonitor locale={locale} />
    {children}
  </>
}
