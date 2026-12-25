import type { ReactNode } from 'react'
import type { AppLocale } from 'i18n/locales'
import { SessionGuard } from './SessionGuard'
import { WorkspaceLayout } from './WorkspaceLayout'

export function ProtectedWorkspaceLayout({ children, locale }: { children: ReactNode; locale?: AppLocale }) {
  return <SessionGuard locale={locale}>
    <WorkspaceLayout locale={locale}>{children}</WorkspaceLayout>
  </SessionGuard>
}
