import type { DateTime } from "@shared/types"

export interface Email {
	id: string
	threadId: string | null
	from: string | null
	to: string | null
	subject: string | null
	snippet: string | null
	receivedAt: DateTime | null
}
