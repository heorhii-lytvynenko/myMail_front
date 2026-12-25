import { emailApi, emailKeys } from "@entities/email";
import { EMPTY_ARRAY } from "@shared/lib/const";
import { getNextPageParam } from "@shared/lib/utils";
import { useInfiniteQuery } from "@tanstack/react-query";


export const useEmailsList = () => {
	const { data, isPending, isLoadingError, fetchNextPage, hasNextPage, isFetchingNextPage } =
		useInfiniteQuery({
			queryKey: emailKeys.list(),
			queryFn: async ({ pageParam }) => {
				const { data } = await emailApi.getList({
					sort: 'receivedAt,desc',
					size: 20,
					page: pageParam
				})

				return data
			},
			initialPageParam: 0,
			getNextPageParam: getNextPageParam
		})
	
	return {
		emails: data?.pages.flatMap((page) => page.content) || EMPTY_ARRAY,
		isEmailsLoading: isPending,
		isEmailsError: isLoadingError,
		fetchNextPage,
		hasNextPage,
		isFetchingNextPage,
	}
}