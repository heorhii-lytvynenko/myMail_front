import type { ZodRawShape } from 'zod'
import z from 'zod'
import type { PaginatedResponse } from '@shared/types'
import type { SelectOptionType } from '@shared/ui/SelectPicker'

export const getNextPageParam = ({ page }: PaginatedResponse<unknown>) => {
  if (page.pageNumber + 1 < page.totalPages) {
    return page.pageNumber + 1
  }

  return undefined
}

export const getPreviousPageParam = ({ page }: PaginatedResponse<unknown>) => {
  if (page.pageNumber >= 1) {
    return page.pageNumber - 1
  }

  return undefined
}

export const equalIds = (
  a: Array<string | number>,
  b: Array<string | number>
) => {
  if (a.length !== b.length) return false

  for (let i = 0; i < a.length; i++) {
    if (String(a[i]) !== String(b[i])) return false
  }

  return true
}

export const createParamSchema = <T extends ZodRawShape>(shape: T) => {
  const Schema = z.object(shape)
  const getKey = (key: keyof T) => key

  return {
    Schema,
    getKey
  } as const
}

export const defaultGetOptionLabel = (option: SelectOptionType) => {
  return option.displayName ?? ''
}

export const isSameOption = (
  o1: SelectOptionType | null,
  o2: SelectOptionType | null
) => {
  if (!o1 || !o2) return false

  return String(o1.id) === String(o2.id)
}

export const formatBytes = (bytes: number) => {
  if (bytes === 0) return '0 B'

  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']

  const i = Math.floor(Math.log(bytes) / Math.log(k))

  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`
}
