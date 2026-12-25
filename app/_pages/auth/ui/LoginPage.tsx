import { resolveLocale, type LocaleParams } from '@shared/i18n/resolveLocale'
import { AuthPage } from './AuthPage'

export async function LoginPage({ params, searchParams }: LocaleParams & { searchParams: Promise<{ reason?: string }> }) {
  return <AuthPage mode='login' locale={await resolveLocale(params)} reason={(await searchParams).reason} />
}
