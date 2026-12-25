import type { AppLocale } from 'i18n/locales'
import { googleIntegrationEnabled } from 'app/_enteties/http/server'
import { getAccountSession } from 'app/_enteties/auth/server'
import { AccountDashboard } from 'app/_features/dashboard/ui'

export async function DashboardPage({ locale, result }: { locale?: AppLocale; result?: string }) {
  const { user } = await getAccountSession()
  // The enclosing SessionGuard handles redirects and session errors.
  if (!user) return null
  return <AccountDashboard email={user.email} locale={locale} googleEnabled={googleIntegrationEnabled()} result={result} />
}
