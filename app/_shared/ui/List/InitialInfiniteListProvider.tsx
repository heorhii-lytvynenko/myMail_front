'use client'
import type { InfiniteData } from '@tanstack/react-query'
import type { ReactNode } from 'react'
import { createContext, useContext } from 'react'
import type { PaginatedResponse } from '@shared/types'

type ContextType<
  TData extends PaginatedResponse<unknown> = PaginatedResponse<unknown>
> = InfiniteData<TData, number> | undefined

const Context = createContext<ContextType>(undefined)

/** Starting data from the server, or undefined when there is no provider. */
export const useInitialInfiniteList = <
  TData extends PaginatedResponse<unknown> = PaginatedResponse<unknown>
>() => {
  return useContext(Context) as InfiniteData<TData, number> | undefined
}

interface Props<TData extends PaginatedResponse<unknown> = PaginatedResponse<unknown>> {
  initialData: InfiniteData<TData, number>
  children?: ReactNode
}

export const InitialInfiniteListProvider = <
  TData extends PaginatedResponse<unknown> = PaginatedResponse<unknown>
>({
  children,
  initialData
}: Props<TData>) => {
  return <Context.Provider value={initialData}>{children}</Context.Provider>
}
