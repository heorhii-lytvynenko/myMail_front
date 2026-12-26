import type { Email } from "./model";

export interface GetEmailListResponse {
	content: Email[]
	nextCursor: string | null
}

export interface SyncEmailsResponse {
	savedCount: number
	hasNewer: boolean
	hasOlder: boolean
}
