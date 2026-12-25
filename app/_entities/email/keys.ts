import { toSearchString } from "@shared/lib/utils";
import type { GetEmailListParams } from "./types";

export const emailKeys = {
	list: (filters?: GetEmailListParams) => [`email:list:${toSearchString(filters)}`]
}
