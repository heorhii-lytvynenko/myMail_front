import { notFound } from 'next/navigation'
import { isLocale } from 'i18n/locales'

export interface LocaleParams { params: Promise<{ locale: string }> }

/** Reads the locale of a page under app/[locale], or shows "not found". */
export async function resolveLocale(params: LocaleParams['params']) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  return locale
}
