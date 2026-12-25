import { getAccountSession } from '@entities/auth/server'
import { googleIntegrationEnabled } from '@shared/api/server'
import { resolveLocale, type LocaleParams } from '@shared/i18n/resolveLocale'
import { AccountDashboard } from './AccountDashboard'

export async function DashboardPage({ params, searchParams }: LocaleParams & { searchParams: Promise<{ google?: string }> }) {
  const locale = await resolveLocale(params)
  const { google } = await searchParams
  const { user } = await getAccountSession()
  // The enclosing SessionGuard handles redirects and session errors.
  if (!user) return null
  return <AccountDashboard email={user.email} locale={locale} googleEnabled={googleIntegrationEnabled()} result={google} />
}
