import { redirect, notFound } from 'next/navigation'
import { isLocale } from 'i18n/locales'
import { workspacePath } from '@shared/lib/navigation'

export default async function LocalizedAccountRedirectPage({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ google?: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const { google } = await searchParams
  redirect(`${workspacePath('dashboard', locale)}${google ? `?google=${encodeURIComponent(google)}` : ''}`)
}
