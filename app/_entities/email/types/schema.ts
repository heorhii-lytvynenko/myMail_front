import { z } from "zod";
import type { DateTime } from "@shared/types";
import type { GetEmailListResponse, SyncEmailsResponse } from "./response";

const nullableText = z.string().nullish().transform((v) => v ?? null)

const emailSchema = z.object({
	id: z.string().min(1),
	threadId: nullableText,
	from: nullableText,
	to: nullableText,
	subject: nullableText,
	snippet: nullableText,
	receivedAt: z.iso.datetime({ offset: true }).nullish().transform((v) => (v ?? null) as DateTime | null)
})

export const emailListResponseSchema: z.ZodType<GetEmailListResponse> = z.object({
	content: z.array(emailSchema),
	nextCursor: nullableText
})

export const syncEmailsResponseSchema: z.ZodType<SyncEmailsResponse> = z.object({
	savedCount: z.number().int().min(0),
	hasNewer: z.boolean(),
	hasOlder: z.boolean()
})
