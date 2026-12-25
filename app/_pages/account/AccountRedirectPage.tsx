import { redirect } from 'next/navigation'
import { workspacePath } from '@shared/lib/navigation'

export default async function AccountRedirectPage({ searchParams }: { searchParams: Promise<{ google?: string }> }) {
  const { google } = await searchParams
  redirect(`${workspacePath('dashboard')}${google ? `?google=${encodeURIComponent(google)}` : ''}`)
}
