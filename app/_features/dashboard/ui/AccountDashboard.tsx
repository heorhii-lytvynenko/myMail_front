import { useTranslations } from 'next-intl'
import type { AppLocale } from 'i18n/locales'
import { Container } from '@shared/ui/Container'
import { ConnectGoogleButton } from 'app/_features/google-integration/ui/ConnectGoogleButton'

export function AccountDashboard({ email, locale, googleEnabled, result }: {
  email: string
  locale?: AppLocale
  googleEnabled: boolean
  result?: string
}) {
  const t = useTranslations('dashboard')

  return <Container className='max-w-3xl gap-6 py-8'>
    <div className='space-y-1'>
      <h1 id='dashboard-title' className='text-2xl font-semibold'>{t('dashboard')}</h1>
      <p className='text-sm text-muted wrap-anywhere'>{email}</p>
    </div>
    <ConnectGoogleButton locale={locale} enabled={googleEnabled} result={result} />
  </Container>
}
