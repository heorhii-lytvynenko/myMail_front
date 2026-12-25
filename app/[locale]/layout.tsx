import type { ReactNode } from 'react'
import { resolveLocale, type LocaleParams } from '@shared/i18n/resolveLocale'

export default async function LocaleLayout({ children, params }: LocaleParams & { children: ReactNode }) {
  await resolveLocale(params)
  return children
}
