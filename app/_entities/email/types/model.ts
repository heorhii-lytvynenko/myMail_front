import { DateTime } from "@shared/types"

export interface Email {
	id: string
	threadId: string | null
	from: string | null
	to: string | null
	subject: string | null
	receivedAt: DateTime
}