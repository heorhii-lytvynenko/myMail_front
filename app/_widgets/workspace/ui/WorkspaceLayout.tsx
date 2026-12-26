import { useTranslations } from 'next-intl'
import type { ReactNode } from 'react'
import type { AppLocale } from 'i18n/locales'
import { Container } from '@shared/ui/Container'
import { workspacePath } from '@shared/lib/navigation'
import { LogoutButton } from '@features/auth'
import { Logo } from '@shared/ui/Logo'
import { WorkspaceAside } from './WorkspaceAside'

export function WorkspaceLayout({ children, locale }: { children: ReactNode; locale?: AppLocale }) {
  const t = useTranslations('workspace.navigation')

  return <div className='flex min-h-dvh flex-col bg-background'>
    <header className='border-b border-panelBorder bg-panel'>
      <Container className='flex-row items-center gap-6 py-4'>
        <Logo href={workspacePath('dashboard', locale)} />
        <nav className='ml-auto flex items-center gap-4' aria-label={t('label')}>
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
