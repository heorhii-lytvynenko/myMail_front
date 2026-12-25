// Mirrors the backend's PageResponse. `number` is the zero-based page index.
export interface PageInfoType {
  size: number
  number: number
  totalElements: number
  totalPages: number
}

export type PaginatedResponse<T> = {
  content: T[]
  page: PageInfoType
}

export interface TotalCountResponse {
  total: number
}
