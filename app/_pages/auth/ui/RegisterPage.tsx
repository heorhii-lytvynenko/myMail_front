import { resolveLocale, type LocaleParams } from '@shared/i18n/resolveLocale'
import { AuthPage } from './AuthPage'

export async function RegisterPage({ params }: LocaleParams) {
  return <AuthPage mode='register' locale={await resolveLocale(params)} />
}
