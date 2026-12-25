import type { AppLocale } from 'i18n/locales'

export function authPath(page: 'login' | 'register', locale?: AppLocale) {
  return `${locale ? `/${locale}` : ''}/${page}`
}

export function workspacePath(page: 'dashboard' | 'emails', locale?: AppLocale) {
  if (page === 'dashboard') return locale ? `/${locale}` : '/'
  return `${locale ? `/${locale}` : ''}/emails`
}
