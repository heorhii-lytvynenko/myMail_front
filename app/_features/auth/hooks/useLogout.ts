'use client'

import { useRouter } from 'next/navigation'
import { useRef, useState } from 'react'
import { useTranslations } from 'next-intl'
import type { AppLocale } from 'i18n/locales'
import { authPath } from '@shared/lib/navigation'
import { logout as logoutRequest } from 'app/_enteties/auth/client'

export function useLogout(locale?: AppLocale) {
  const router = useRouter()
  const t = useTranslations('auth')
  const submitting = useRef(false)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  async function logout() {
    if (submitting.current) return
    submitting.current = true
    setPending(true)
    setError('')
    try {
      await logoutRequest()
      router.replace(authPath('login', locale))
      router.refresh()
    } catch {
      setError(t('unavailable'))
      submitting.current = false
      setPending(false)
    }
  }
  return { pending, error, logout }
}
