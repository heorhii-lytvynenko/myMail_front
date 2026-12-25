import { defaultLocale, type AppLocale } from 'i18n/locales'

// English is the default language, so its URLs have no locale prefix.
function localePrefix(locale?: AppLocale) {
  return locale && locale !== defaultLocale ? `/${locale}` : ''
}

export function authPath(page: 'login' | 'register', locale?: AppLocale) {
  return `${localePrefix(locale)}/${page}`
}

export function workspacePath(page: 'dashboard' | 'emails', locale?: AppLocale) {
  if (page === 'dashboard') return localePrefix(locale) || '/'
  return `${localePrefix(locale)}/emails`
}

/** Makes "/en/emails" and "/emails/" equal to "/emails". */
export function stripDefaultLocale(pathname: string) {
  const path = pathname.replace(/\/$/, '')
  const prefix = `/${defaultLocale}`
  return (path === prefix || path.startsWith(`${prefix}/`) ? path.slice(prefix.length) : path) || '/'
}
