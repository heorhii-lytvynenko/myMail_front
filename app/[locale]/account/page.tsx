import { redirect } from 'next/navigation'
import { resolveLocale, type LocaleParams } from '@shared/i18n/resolveLocale'
import { workspacePath } from '@shared/lib/navigation'

// Keeps old links to /account working.
export default async function AccountRedirect({ params, searchParams }: LocaleParams & { searchParams: Promise<{ google?: string }> }) {
  const locale = await resolveLocale(params)
  const { google } = await searchParams
  redirect(`${workspacePath('dashboard', locale)}${google ? `?google=${encodeURIComponent(google)}` : ''}`)
}
