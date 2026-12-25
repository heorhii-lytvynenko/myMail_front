'use client'

import { useTranslations } from 'next-intl'
import { Button } from '@shared/ui/Button'
import type { AppLocale } from 'i18n/locales'
import { useLogout } from '../hooks'

export function LogoutButton({ locale, variant = 'primary' }: { locale?: AppLocale; variant?: 'primary' | 'secondary' }) {
  const t = useTranslations('auth')
  const { pending, error, logout } = useLogout(locale)
  return <><Button variant={variant} size="m" loading={pending} onClick={logout}>{pending ? t('loggingOut') : t('logout')}</Button>{error && <p role="alert" className="text-sm text-red-700">{error}</p>}</>
}
