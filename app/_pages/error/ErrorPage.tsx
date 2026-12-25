'use client'
import { usePathname } from 'next/navigation'
import { isLocale } from 'i18n/locales'
import { AccountFailure } from 'app/_features/auth/ui'
export default function ErrorPage({ reset }: { reset: () => void }) {
  const segment = usePathname().split('/')[1]
  return <AccountFailure retry={reset} locale={isLocale(segment) ? segment : undefined} />
}
