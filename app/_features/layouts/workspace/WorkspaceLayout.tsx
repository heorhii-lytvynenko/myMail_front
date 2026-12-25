import Link from 'next/link'
import { useTranslations } from 'next-intl'
import type { ReactNode } from 'react'
import type { AppLocale } from 'i18n/locales'
import { Container } from '@shared/ui/Container'
import { workspacePath } from '@shared/lib/navigation'
import { LogoutButton } from 'app/_features/auth/ui'
import { WorkspaceAside } from 'app/_features/workspace/ui'

export function WorkspaceLayout({ children, locale }: { children: ReactNode; locale?: AppLocale }) {
  const t = useTranslations('dashboard')

  return <div className='flex min-h-dvh flex-col bg-background'>
    <header className='border-b border-panelBorder bg-panel'>
      <Container className='flex-row items-center gap-6 py-4'>
        <Link href={workspacePath('dashboard', locale)} className='text-xl font-bold' aria-label='myMail'>
          my<span className='text-accent'>Mail</span>
        </Link>
        <nav className='ml-auto flex items-center gap-4' aria-label={t('navigation')}>
          <LogoutButton locale={locale} variant='secondary' />
        </nav>
      </Container>
    </header>
    <div className='flex flex-1'>
      <WorkspaceAside locale={locale} />
      <main className='min-w-0 flex-1'>{children}</main>
    </div>
  </div>
}
