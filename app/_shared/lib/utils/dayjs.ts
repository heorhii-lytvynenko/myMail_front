import 'dayjs/locale/en'
import 'dayjs/locale/pl'
import 'dayjs/locale/uk'
import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import { defaultLocale } from 'i18n/locales'

dayjs.extend(relativeTime)

/** Our Ukrainian locale is "ua", but date libraries call the language "uk". */
export const toDateLocale = (locale: string = defaultLocale) => locale === 'ua' ? 'uk' : locale

export const dj = dayjs
