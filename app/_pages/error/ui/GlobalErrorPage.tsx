'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { defaultLocale, isLocale } from 'i18n/locales'
import { ErrorPanel } from '@shared/ui/ErrorPanel'
import enCommon from '../../../../messages/en/common.json'
import enErrors from '../../../../messages/en/errors.json'
import plCommon from '../../../../messages/pl/common.json'
import plErrors from '../../../../messages/pl/errors.json'
import uaCommon from '../../../../messages/ua/common.json'
import uaErrors from '../../../../messages/ua/errors.json'
import type { ErrorPageProps } from './ErrorPage'

// The root layout failed, so its translations are not available here.
const texts = {
  en: { ...enCommon, ...enErrors },
  pl: { ...plCommon, ...plErrors },
  ua: { ...uaCommon, ...uaErrors }
}

/** Last resort: replaces the whole document when the root layout fails. */
export function GlobalErrorPage({ error, retry }: ErrorPageProps) {
  const segment = usePathname()?.split('/')[1] ?? ''
  const locale = isLocale(segment) ? segment : defaultLocale
  const text = texts[locale]
  useEffect(() => { console.error('Application error', error.digest ?? error) }, [error])

  return <html lang={locale === 'ua' ? 'uk' : locale}>
    <body className='m-0 min-h-dvh bg-background font-sans text-foreground'>
      <title>{text.pageTitle}</title>
      <ErrorPanel title={text.pageTitle} description={text.pageDescription} retryLabel={text.retry} onRetry={retry} />
    </body>
  </html>
}
