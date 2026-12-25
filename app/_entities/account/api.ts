import { userApiClient } from '@shared/api'
import type { FetchOptions, FetchParams } from '@shared/api'
import type { GetAccountResponse } from './types/response'

export const accountApi = {
	getAccount: async (options?: FetchOptions<FetchParams>) => {
		return userApiClient.get<GetAccountResponse>('/account', options)
	}
}
