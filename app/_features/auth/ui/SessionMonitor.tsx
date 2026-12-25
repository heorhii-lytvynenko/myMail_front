'use client'

import type { AppLocale } from 'i18n/locales'
import { useSessionMonitor } from '../hooks'

export function SessionMonitor(props: { locale?: AppLocale; recover?: boolean }) {
  useSessionMonitor(props)
  return null
}
