import type { ReactNode } from 'react'
import { redirect } from 'next/navigation'
import type { AppLocale } from 'i18n/locales'
import { authPath } from '@shared/lib/navigation'
import { getAccountSession } from '@entities/auth/server'
import { AccountFailure, SessionMonitor } from '@features/auth'
import { QueryClientProvider } from '@shared/providers'

export async function SessionGuard({ children, locale }: { children: ReactNode; locale?: AppLocale }) {
	const { token, user, error } = await getAccountSession()
	if (error) return <AccountFailure locale={locale} forbidden={error.status === 403} />
	if (!user) redirect(`${authPath('login', locale)}${token ? '?reason=session-expired' : ''}`)

	return (
		<QueryClientProvider>
			<SessionMonitor locale={locale} />
			{children}
		</QueryClientProvider>
	)
}
