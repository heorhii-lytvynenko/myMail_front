import { notFound } from 'next/navigation'
import { isLocale } from 'i18n/locales'
import { DashboardPage } from './DashboardPage'

export default async function LocalizedDashboardPage({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ google?: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  return <DashboardPage locale={locale} result={(await searchParams).google} />
}
