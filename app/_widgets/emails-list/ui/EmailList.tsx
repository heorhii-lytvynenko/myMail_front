'use client'

import { useTranslations } from "next-intl"
import { Button } from "@shared/ui/Button"
import { ErrorMessage } from "@shared/ui/ErrorMessage"
import { NoData } from "@shared/ui/NoData"
import { Spinner } from "@shared/ui/Spinner"
import { useEmailsList } from "../lib/useEmailsList"
import { EmailsVirtualList } from "./EmailsVirtualList"

export const EmailList = () => {
	const t = useTranslations('emails.list')
	const {
		emails,
		isEmailsLoading,
		isEmailsError,
		isGmailDisconnected,
		isSyncError,
		reload,
		fetchNextPage,
		canLoadMore,
		isFetchingNextPage,
		isFetchNextPageError
	} = useEmailsList();

	if (isEmailsLoading) return <Loading text={t('loading')} />
	if (isGmailDisconnected) return <p className="text-sm text-muted">{t('notConnected')}</p>
	if (isEmailsError) return <Failure text={t('error')} onRetry={reload} />
	if (!emails.length) return <NoData title={t('empty')} />

	return (
		<>
			{isSyncError && <Failure text={t('syncError')} onRetry={reload} />}

			<EmailsVirtualList
				emails={emails}
				canLoadMore={canLoadMore}
				onLoadMore={fetchNextPage}
			>
				{isFetchingNextPage && <Loading text={t('loadingMore')} />}
				{isFetchNextPageError && <Failure text={t('loadMoreError')} onRetry={fetchNextPage} />}
			</EmailsVirtualList>
		</>
	)
}

const Loading = ({ text }: { text: string }) => (
	<div role="status" className="flex items-center gap-2 py-3 text-sm text-muted">
		<Spinner aria-hidden="true" className="text-accent" />
		{text}
	</div>
)

const Failure = ({ text, onRetry }: { text: string; onRetry: () => void }) => {
	const t = useTranslations('common')

	return (
		<div className="flex flex-wrap items-center gap-3 py-3">
			<ErrorMessage role="alert" className="text-sm font-normal text-danger">{text}</ErrorMessage>
			<Button variant="secondary" onClick={() => onRetry()}>{t('retry')}</Button>
		</div>
	)
}
