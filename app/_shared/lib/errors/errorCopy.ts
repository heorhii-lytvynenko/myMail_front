import type messages from '../../../../messages/en/errors.json'

export type ErrorMessage = keyof typeof messages

const ERROR_MESSAGES: Record<string, ErrorMessage> = {
  INVALID_CREDENTIALS: 'invalidCredentials',
  ACCOUNT_EXISTS: 'accountExists',
  REGISTRATION_REJECTED: 'registrationRejected',
  RATE_LIMITED: 'rateLimited',
  FORBIDDEN: 'forbidden',
  SESSION_EXPIRED: 'sessionExpired',
  VALIDATION_ERROR: 'invalidDetails',
  GOOGLE_UNAVAILABLE: 'unavailable',
  GOOGLE_REQUEST_REJECTED: 'googleRequestRejected',
  GOOGLE_CONFLICT: 'googleConflict',
  DISCONNECT_PENDING: 'googleDisconnectPending',
}

/** Turns an API error code into a translated text. `t` reads the "errors" messages. */
export function errorCopy(code: string, t: (key: ErrorMessage) => string) {
  return t(Object.hasOwn(ERROR_MESSAGES, code) ? ERROR_MESSAGES[code] : 'unavailable')
}
