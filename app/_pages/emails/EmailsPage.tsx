import { useTranslations } from 'next-intl'
import { Container } from '@shared/ui/Container'

export function EmailsPage() {
  const t = useTranslations('dashboard')

  return <Container className='max-w-3xl gap-6 py-8'>
    <h1 className='text-2xl font-semibold'>{t('emails')}</h1>
    <p className='text-sm text-muted'>{t('emailsPlaceholder')}</p>
  </Container>
}
