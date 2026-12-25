'use client'

import { useEffect, useRef } from 'react'
import type { AuthFieldErrors } from './useAuthForm'

export function useAuthFormFeedback({ pending, fields, error }: {
  pending: boolean
  fields: AuthFieldErrors
  error: string
}) {
  const formRef = useRef<HTMLFormElement>(null)
  const alertRef = useRef<HTMLParagraphElement>(null)
  useEffect(() => {
    if (pending) return
    if (Object.keys(fields).length) {
      formRef.current?.querySelector<HTMLInputElement>('[aria-invalid="true"]')?.focus()
    } else if (error) {
      alertRef.current?.focus()
    }
  }, [fields, error, pending])

  return { formRef, alertRef }
}
