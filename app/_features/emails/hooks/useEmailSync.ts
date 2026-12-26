'use client'
import { useEffect, useRef } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { emailApi, emailKeys } from '@entities/email'

async function syncEmails(total: number) {
  let { data } = await emailApi.sync('NEWEST')
  let savedCount = data.savedCount

  while (data.hasNewer && data.savedCount > 0) {
    data = (await emailApi.sync('NEWEST')).data
    savedCount += data.savedCount
  }

  while (data.hasOlder && savedCount < total) {
    data = (await emailApi.sync('OLDER')).data
    if (data.savedCount === 0) break
    savedCount += data.savedCount
  }

  return savedCount
}

export function useEmailSync({ enabled = true, total = 0 }: { enabled?: boolean; total?: number } = {}) {
  const queryClient = useQueryClient()
  const started = useRef(false)
  const { mutate, isPending, error } = useMutation({
    mutationFn: () => syncEmails(total),
    onSettled: (savedCount) => savedCount === 0
      ? undefined
      : queryClient.invalidateQueries({ queryKey: emailKeys.list() })
  })

  useEffect(() => {
    if (!enabled || started.current) return
    started.current = true
    mutate()
  }, [enabled, mutate])

  return { isSyncing: isPending, syncError: error, startSync: () => mutate() }
}
