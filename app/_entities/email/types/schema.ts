import { z } from "zod";
import type { DateTime } from "@shared/types";
import type { GetEmailListResponse } from "./response";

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
	page: z.object({
		size: z.number().int().min(1),
		number: z.number().int().min(0),
		totalElements: z.number().int().min(0),
		totalPages: z.number().int().min(0)
	})
})
