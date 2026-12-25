'use client'
import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import type { AppLocale } from 'i18n/locales'
import { ErrorPanel } from '@shared/ui/ErrorPanel'
import { LogoutButton } from './LogoutButton'

/** Shown when the account service fails or refuses the current user. */
export function AccountFailure({ locale, forbidden = false }: { locale?: AppLocale; forbidden?: boolean }) {
  const router = useRouter()
  const t = useTranslations('errors')
  const common = useTranslations('common')

  return <ErrorPanel
    title={t('accountTitle')}
    description={forbidden ? t('forbidden') : t('accountError')}
    retryLabel={common('retry')}
    onRetry={() => router.refresh()}
  >
    <LogoutButton locale={locale} />
  </ErrorPanel>
}
