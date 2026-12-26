import { useLocale, useTranslations } from "next-intl";
import { toNormalizeDate } from "@shared/lib/utils/toNormalizeDate";
import { Avatar } from "@shared/ui/Avatar";
import { Card } from "@shared/ui/Card";
import type { Email } from "../types";

type Props = {
	email: Email;
}

export const EmailRow: React.FC<Props> = ({ email }) => {
	const t = useTranslations('emails.row')
	const locale = useLocale()

	return (
		<Card
			size='sm'
			className='min-h-18 px-3 py-1.5'
			slotProps={{ content: { className: 'min-w-0 flex-row items-center' } }}
		>
			<Avatar fallback={email.from ?? '?'} className='size-9' />

			<div className='min-w-0 flex-1'>
				<div className='flex items-center gap-3'>
					<Card.Title size='sm' className='min-w-0 flex-1 truncate'>
						{email.from ?? t('unknownSender')}
					</Card.Title>
					<span className='shrink-0 text-xs text-muted'>
						{toNormalizeDate({ startDate: email.receivedAt, locale })}
					</span>
				</div>
				<p className='truncate text-sm'>{email.subject ?? t('noSubject')}</p>
				<p className='truncate text-xs text-muted'>{email.snippet}</p>
			</div>
		</Card>
	)
}
