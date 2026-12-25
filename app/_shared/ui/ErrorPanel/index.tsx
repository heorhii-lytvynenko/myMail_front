'use client'
import type { ReactNode } from 'react'
import { Button } from '@shared/ui/Button'
import { HelperText } from '@shared/ui/HelperText'
import { PanelLayout } from '@shared/ui/PanelLayout'
import { Section } from '@shared/ui/Section'

export function ErrorPanel({ title, description, retryLabel, onRetry, children }: {
  title: ReactNode
  description: ReactNode
  retryLabel: string
  onRetry: () => void
  children?: ReactNode
}) {
  return <PanelLayout labelledBy='error-title'>
    <Section.Panel.Title as='h1' id='error-title' className='text-lg font-bold'>{title}</Section.Panel.Title>
    <HelperText role='alert' className='text-base leading-relaxed font-normal text-muted'>{description}</HelperText>
    <Button
      variant='secondary'
      onClick={onRetry}
      className='h-auto rounded-lg border-panelBorder bg-panel px-4 py-3 text-base font-semibold text-foreground focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-accent'
    >
      {retryLabel}
    </Button>
    {children}
  </PanelLayout>
}
