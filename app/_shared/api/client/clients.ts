import { FetchClient } from './FetchClient'

export const publicApiClient = new FetchClient({
  baseURL: '/api/public'
})

export const userApiClient = new FetchClient({
  baseURL: '/api/user',
  credentials: 'same-origin'
})
