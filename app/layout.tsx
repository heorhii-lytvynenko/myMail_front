import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { NextIntlClientProvider } from 'next-intl'
import { getLocale } from 'next-intl/server'
import './globals.css'

export const metadata: Metadata = {
  title: 'My mail',
  description: 'Your personal email workspace',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32' },
      { url: '/favicon.svg', type: 'image/svg+xml' }
    ],
    apple: '/apple-touch-icon.png'
  }
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const locale = await getLocale()
  return <html lang={locale === 'ua' ? 'uk' : locale} className='min-h-full'>
    <body className='m-0 min-h-dvh bg-background bg-[linear-gradient(180deg,rgba(219,234,254,0.58),transparent_38%)] font-sans text-foreground'>
      <NextIntlClientProvider>{children}</NextIntlClientProvider>
    </body>
  </html>
}
