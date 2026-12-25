import { getAccountSession } from '@entities/auth/server'
import { googleIntegrationEnabled } from '@shared/api/server'
import { resolveLocale, type LocaleParams } from '@shared/i18n/resolveLocale'
import { ServerFetchBoundary } from '@shared/ui/ServerFetchBoundary'
import { AccountDashboard } from './AccountDashboard'

export async function DashboardPage({ params, searchParams }: LocaleParams & { searchParams: Promise<{ google?: string }> }) {
  const locale = await resolveLocale(params)
  const { google } = await searchParams

  return <ServerFetchBoundary
    fetcher={getAccountSession}
    // The enclosing SessionGuard handles redirects and session errors.
    render={({ user }) => user && (
      <AccountDashboard email={user.email} locale={locale} googleEnabled={googleIntegrationEnabled()} result={google} />
    )}
  />
}
