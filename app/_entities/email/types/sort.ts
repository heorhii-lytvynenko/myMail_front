import { SortOptionType } from '@shared/types/sort';
import { Email } from './model';

export const EMAIL_LIST_SORT_OPTIONS: SortOptionType<Email>[] = [];

export const EMAIL_LIST_SORT_OPTIONS_IDS =
	EMAIL_LIST_SORT_OPTIONS.map((v) => v.id);