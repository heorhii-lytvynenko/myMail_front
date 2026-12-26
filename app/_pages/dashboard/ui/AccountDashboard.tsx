'use client'
import { useEffect } from 'react'
import { useTranslations } from 'next-intl'
import type { AppLocale } from 'i18n/locales'
import { Button } from '@shared/ui/Button'
import { Container } from '@shared/ui/Container'
import { ErrorMessage } from '@shared/ui/ErrorMessage'
import { Spinner } from '@shared/ui/Spinner'
import { ConnectGoogleButton } from '@features/google-integration'
import { useEmailSync } from '@features/emails/hooks/useEmailSync'

const FIRST_SYNC_TOTAL = 100

export function AccountDashboard({ email, locale, googleEnabled, result }: {
  email: string
  locale?: AppLocale
  googleEnabled: boolean
  result?: string
}) {
  const t = useTranslations('dashboard')
  const syncText = useTranslations('emails.sync')
  const common = useTranslations('common')
  const justConnected = googleEnabled && result === 'connected'
  const { isSyncing, syncError, startSync } = useEmailSync({ enabled: justConnected, total: FIRST_SYNC_TOTAL })

  useEffect(() => {
    if (justConnected) window.history.replaceState(null, '', window.location.pathname)
  }, [justConnected])

  return <Container className='max-w-3xl gap-6 py-8'>
    <div className='space-y-1'>
      <h1 id='dashboard-title' className='text-2xl font-semibold'>{t('title')}</h1>
      <p className='text-sm text-muted wrap-anywhere'>{email}</p>
    </div>
    <ConnectGoogleButton locale={locale} enabled={googleEnabled} result={result} />
    {isSyncing && <div role='status' className='flex items-center gap-2 text-sm text-muted'>
      <Spinner aria-hidden='true' className='text-accent' />
      {syncText('loading')}
    </div>}
    {syncError && <div className='flex flex-wrap items-center gap-3'>
      <ErrorMessage role='alert' className='text-sm font-normal text-danger'>{syncText('failed')}</ErrorMessage>
      <Button variant='secondary' onClick={startSync}>{common('retry')}</Button>
    </div>}
  </Container>
}
