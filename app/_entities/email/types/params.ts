import { PaginationSchema, QueryEnum, QueryString } from "@shared/lib/schemas";
import { createParamSchema } from "@shared/lib/utils";
import z from "zod";
import { EMAIL_LIST_SORT_OPTIONS_IDS } from "./sort";

export const emailListParams = createParamSchema({
	...PaginationSchema.shape,
	search: QueryString,
	sort: QueryEnum(EMAIL_LIST_SORT_OPTIONS_IDS)
})

export type GetEmailListParams = z.infer<typeof emailListParams.Schema>