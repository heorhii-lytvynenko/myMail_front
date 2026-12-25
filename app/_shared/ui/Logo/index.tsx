import type { ComponentProps } from 'react'
import Link from 'next/link'
import { cn } from '@shared/lib/utils'
import { Icon } from '@shared/ui/Icon'

export type LogoProps = ComponentProps<typeof Link>

export const Logo = ({ className, ...props }: LogoProps) => (
  <Link
    aria-label='myMail'
    className={cn(
      'flex w-fit shrink-0 items-center gap-2 text-xl font-bold focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-accent',
      className
    )}
    {...props}
  >
    <Icon name='logo' size={32} aria-hidden='true' />
    <span>my<span className='text-accent'>Mail</span></span>
  </Link>
)
