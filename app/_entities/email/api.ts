import { userApiClient } from "@shared/api";
import type { GetEmailListParams, GetEmailListResponse } from "./types";

export const emailApi = {
	getList: (params: GetEmailListParams) => {
		return userApiClient.get<GetEmailListResponse, GetEmailListParams>('/emails',
			{ params }
		)
	}
}
