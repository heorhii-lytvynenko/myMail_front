'use client'
import { useEffect } from 'react'
import { useTranslations } from 'next-intl'
import { ErrorPanel } from '@shared/ui/ErrorPanel'

export interface ErrorPageProps {
  error: Error & { digest?: string }
  retry: () => void
}

/** Catches every unhandled error below the root layout. */
export function ErrorPage({ error, retry }: ErrorPageProps) {
  const t = useTranslations('errors')
  const common = useTranslations('common')
  useEffect(() => { console.error('Page error', error.digest ?? error) }, [error])

  return <ErrorPanel title={t('pageTitle')} description={t('pageDescription')} retryLabel={common('retry')} onRetry={retry} />
}
