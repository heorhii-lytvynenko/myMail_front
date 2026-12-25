import type { SortOptionType } from '@shared/types/sort';
import type { Email } from './model';

export const EMAIL_LIST_SORT_OPTIONS = [
	{ id: 'receivedAt,desc', displayName: '' },
	{ id: 'receivedAt,asc', displayName: '' }
] as const satisfies SortOptionType<Email>[]

export const EMAIL_LIST_SORT_OPTIONS_IDS =
	EMAIL_LIST_SORT_OPTIONS.map((v) => v.id)
