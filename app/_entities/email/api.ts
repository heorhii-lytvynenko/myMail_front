import { userApiClient } from "@shared/api";
import type { EmailSyncDirection, GetEmailListParams, GetEmailListResponse, SyncEmailsResponse } from "./types";

export const emailApi = {
	getList: (params: GetEmailListParams) => {
		return userApiClient.get<GetEmailListResponse, GetEmailListParams>('/emails',
			{ params }
		)
	},

	sync: (direction: EmailSyncDirection) => {
		return userApiClient.post<SyncEmailsResponse>('/emails/sync', undefined, {
			params: { direction },
			timeout: 60_000
		})
	}
}
