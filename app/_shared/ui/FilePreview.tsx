'use client'
import type { ImageProps } from 'next/image'
import Image from 'next/image'
import { useEffect, useMemo } from 'react'
import { formatBytes } from '@shared/lib/utils'
import { Icon } from './Icon'

interface FilePreviewProps extends Omit<ImageProps, 'src' | 'alt'> {
  file?: File
}

/** Shows an image, or the name and size of any other file. */
export const FilePreview = ({ file, ...rest }: FilePreviewProps) => {
  const previewUrl = useMemo(
    () => file?.type.startsWith('image/') && URL.createObjectURL(file),
    [file]
  )

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl)
      }
    }
  }, [previewUrl])

  if (!file) {
    return null
  }

  if (!previewUrl) {
    return (
      <div className='flex min-w-0 items-center gap-2 text-sm'>
        <Icon name='fileText' size={20} className='text-muted' />
        <span className='truncate'>{file.name}</span>
        <span className='shrink-0 text-muted'>{formatBytes(file.size)}</span>
      </div>
    )
  }

  return <Image src={previewUrl} alt={file.name} {...rest} />
}
