'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTranslations } from 'next-intl'
import type { AppLocale } from 'i18n/locales'
import { stripDefaultLocale, workspacePath } from '@shared/lib/navigation'

export function WorkspaceAside({ locale }: { locale?: AppLocale }) {
  const pathname = stripDefaultLocale(usePathname())
  const t = useTranslations('workspace.navigation')

  return <aside className='w-32 shrink-0 border-r border-panelBorder bg-panel p-3 sm:w-60 sm:p-4'>
    <nav className='space-y-2' aria-label={t('label')}>
      {(['dashboard', 'emails'] as const).map(page => {
        const href = workspacePath(page, locale)
        const active = pathname === href
        return <Link
          key={page}
          href={href}
          aria-current={active ? 'page' : undefined}
          className={`flex min-h-11 items-center rounded-lg px-3 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${active ? 'bg-accent-soft text-accent' : 'text-muted hover:bg-background hover:text-foreground'}`}
        >
          {t(page)}
        </Link>
      })}
    </nav>
  </aside>
}
