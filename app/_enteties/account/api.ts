import { userApiClient } from 'app/_enteties/http/client'
import type { FetchOptions, FetchParams } from 'app/_enteties/http/lib'
import type { GetAccountResponse } from './types/response'

export const accountApi = {
	getAccount: async (options?: FetchOptions<FetchParams>) => {
		return userApiClient.get<GetAccountResponse>('/account', options)
	}
}
