import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { defaultLocale, isLocale } from 'i18n/locales'
import { workspacePath } from '@shared/lib/navigation'
import { HelperText } from '@shared/ui/HelperText'
import { PanelLayout } from '@shared/ui/PanelLayout'

export function NotFoundPage() {
  const locale = useLocale()
  const t = useTranslations('errors')
  const common = useTranslations('common')

  return <PanelLayout labelledBy='not-found-title'>
    <h1 id='not-found-title' className='text-lg font-bold'>{t('notFoundTitle')}</h1>
    <HelperText className='text-base leading-relaxed font-normal text-muted'>{t('notFoundDescription')}</HelperText>
    <Link href={workspacePath('dashboard', isLocale(locale) ? locale : defaultLocale)} className='font-semibold text-accent-strong'>
      {common('home')}
    </Link>
  </PanelLayout>
}
