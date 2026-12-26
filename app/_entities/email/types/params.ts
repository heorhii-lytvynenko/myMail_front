import { z } from "zod";
import { QueryNumber, QueryString } from "@shared/lib/schemas";
import { createParamSchema } from "@shared/lib/utils";

export const emailListParams = createParamSchema({
	after: QueryString,
	size: QueryNumber
})

export type GetEmailListParams = z.infer<typeof emailListParams.Schema>

export const emailSyncDirectionSchema = z.enum(['NEWEST', 'OLDER'])

export type EmailSyncDirection = z.infer<typeof emailSyncDirectionSchema>
