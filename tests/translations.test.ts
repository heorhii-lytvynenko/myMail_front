import { expect, it } from 'vitest'
import en from '../messages/en'
import pl from '../messages/pl'
import ua from '../messages/ua'
import { errorCopy } from '../app/_shared/lib/errors'

it.each([{ locale: 'pl', messages: pl }, { locale: 'ua', messages: ua }])(
  'keeps auth and dashboard translation keys consistent in $locale',
  ({ messages }) => {
    for (const name of ['common', 'auth', 'errors', 'google', 'dashboard'] as const) expect(Object.keys(messages[name]).sort()).toEqual(Object.keys(en[name]).sort())
  }
)

it('uses an available localized message when Google integration is unavailable', () => {
  for (const messages of [en, pl, ua]) {
    expect(errorCopy('GOOGLE_UNAVAILABLE', key => messages.errors[key])).toBe(messages.errors.unavailable)
  }
})
