import type { z } from "zod";
import { PaginationSchema, QueryEnum } from "@shared/lib/schemas";
import { createParamSchema } from "@shared/lib/utils";
import { EMAIL_LIST_SORT_OPTIONS_IDS } from "./sort";

export const emailListParams = createParamSchema({
	...PaginationSchema.shape,
	sort: QueryEnum(EMAIL_LIST_SORT_OPTIONS_IDS)
})

export type GetEmailListParams = z.infer<typeof emailListParams.Schema>
