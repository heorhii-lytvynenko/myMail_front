import { useTranslations } from 'next-intl'
import { Container } from '@shared/ui/Container'
import { EmailList } from '@widgets/emails-list'

export function EmailsPage() {
  const t = useTranslations('emails')

  return <Container className='max-w-3xl gap-6 py-8'>
    <h1 className='text-2xl font-semibold'>{t('title')}</h1>
    <p className='text-sm text-muted'>{t('placeholder')}</p>
    <EmailList />
  </Container>
}
