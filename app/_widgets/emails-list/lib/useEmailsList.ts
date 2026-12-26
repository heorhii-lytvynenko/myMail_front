import { emailApi, emailKeys } from "@entities/email";
import { useEmailSync } from "@features/emails/hooks/useEmailSync";
import type { FetchError } from "@shared/api";
import { EMPTY_ARRAY } from "@shared/lib/const";
import { useInfiniteQuery } from "@tanstack/react-query";

const PAGE_SIZE = 20

type PageParam = {
	after: string | null
	needsSync: boolean
}

const firstPage: PageParam = { after: null, needsSync: false }

const getErrorCode = (error: FetchError | null) => error?.error

export const useEmailsList = () => {
	const { isSyncing, syncError, startSync } = useEmailSync()

	const { data, error, isPending, isLoadingError, refetch, fetchNextPage, hasNextPage, isFetching, isFetchingNextPage, isFetchNextPageError } =
		useInfiniteQuery({
			queryKey: emailKeys.list(),
			queryFn: async ({ pageParam: { after, needsSync } }) => {
				if (needsSync) await emailApi.sync('OLDER')
				const { data } = await emailApi.getList({ after, size: PAGE_SIZE })

				return data
			},
			initialPageParam: firstPage,
			getNextPageParam: ({ content, nextCursor }): PageParam | undefined => {
				const lastEmail = content.at(-1)
				if (!lastEmail) return undefined

				return { after: nextCursor ?? lastEmail.id, needsSync: nextCursor === null }
			}
		})

	const emails = data?.pages.flatMap((page) => page.content) ?? EMPTY_ARRAY
	const isEmpty = emails.length === 0
	const listErrorCode = isLoadingError ? getErrorCode(error) : undefined

	return {
		emails,
		isEmailsLoading: isPending || (isEmpty && (isSyncing || isFetching)),
		isEmailsError: isLoadingError || (isEmpty && !!syncError),
		isGmailDisconnected:
			listErrorCode === 'GOOGLE_DISCONNECTED' ||
			listErrorCode === 'GOOGLE_RECONNECT_REQUIRED' ||
			getErrorCode(syncError) === 'GOOGLE_DISCONNECTED',
		isSyncError: !!syncError,
		reload: () => {
			refetch()
			startSync()
		},
		fetchNextPage,
		canLoadMore: hasNextPage && !isFetching && !isFetchNextPageError,
		isFetchingNextPage,
		isFetchNextPageError,
	}
}
