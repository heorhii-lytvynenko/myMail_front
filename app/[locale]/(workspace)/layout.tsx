import type { ReactNode } from 'react'
import { SessionGuard, WorkspaceLayout } from '@widgets/workspace'
import { resolveLocale, type LocaleParams } from '@shared/i18n/resolveLocale'

export default async function Layout({ children, params }: LocaleParams & { children: ReactNode }) {
	const locale = await resolveLocale(params)
	return (
		<SessionGuard locale={locale}>
			<WorkspaceLayout locale={locale}>{children}</WorkspaceLayout>
		</SessionGuard>
	)
}
