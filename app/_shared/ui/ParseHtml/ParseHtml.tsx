'use client'
import { useMemo, useState, type ComponentProps } from 'react'
import parse from 'html-react-parser'
import { useTranslations } from 'next-intl'
import { cn } from '@shared/lib/utils'
import { Button } from '@shared/ui/Button'
import { hasRemoteImages, sanitizeHtml } from './sanitize'
import { createParserOptions } from './transforms'

export interface ParseHtmlProps extends Omit<ComponentProps<'div'>, 'children'> {
  html: string
}

/** Safely shows HTML from an email. Remote images wait for the user's click. */
export const ParseHtml = ({ html, className, ...props }: ParseHtmlProps) => {
  const t = useTranslations('common')
  // Remember the HTML, so the next email starts with blocked images again.
  const [allowedHtml, setAllowedHtml] = useState<string | null>(null)
  const showImages = allowedHtml === html
  const cleanHtml = useMemo(() => sanitizeHtml(html), [html])
  const content = useMemo(() => parse(cleanHtml, createParserOptions(showImages)), [cleanHtml, showImages])

  if (!cleanHtml) return null

  return (
    <div className={cn('wrap-anywhere', className)} {...props}>
      {!showImages && hasRemoteImages(cleanHtml) && (
        <div className='mb-4 flex flex-wrap items-center gap-3 text-sm text-muted'>
          {t('imagesBlocked')}
          <Button variant='secondary' size='s' onClick={() => setAllowedHtml(html)}>{t('showImages')}</Button>
        </div>
      )}
      {content}
    </div>
  )
}
