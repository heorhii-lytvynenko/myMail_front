import type { ReactNode } from 'react'
import { notFound } from 'next/navigation'
import { isLocale } from 'i18n/locales'
import { ProtectedWorkspaceLayout } from './ProtectedWorkspaceLayout'

export default async function LocalizedWorkspaceRouteLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  return <ProtectedWorkspaceLayout locale={locale}>{children}</ProtectedWorkspaceLayout>
}
