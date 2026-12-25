/* eslint-disable @next/next/no-img-element */
import {
  attributesToProps,
  domToReact,
  Element,
  type DOMNode,
  type HTMLReactParserOptions
} from 'html-react-parser'
import type { ReactNode } from 'react'
import { isRemoteImage } from './sanitize'

function renderLink({ href, ...attributes }: Element['attribs'], children: ReactNode) {
  // A relative address would open a page of our app, so it stays plain text.
  if (!href || !/^(https?:|mailto:|tel:)/i.test(href.trim())) return <span>{children}</span>

  // Our attributes come last, so the email can't replace them.
  return (
    <a {...attributesToProps(attributes)} href={href} target='_blank' rel='noopener noreferrer nofollow'>
      {children}
    </a>
  )
}

function renderImage({ src, alt = '', ...attributes }: Element['attribs'], showImages: boolean) {
  if (!src || (isRemoteImage(src) && !showImages)) return <>{alt}</>

  return (
    <img
      {...attributesToProps(attributes)}
      src={src}
      alt={alt}
      loading='lazy'
      decoding='async'
      referrerPolicy='no-referrer'
      className='block h-auto max-w-full'
    />
  )
}

/** Tells the parser how to show links, images, tables and lists. */
export function createParserOptions(showImages: boolean): HTMLReactParserOptions {
  const options: HTMLReactParserOptions = {
    replace(node) {
      if (!(node instanceof Element)) return undefined
      const children = () => domToReact(node.children as DOMNode[], options)

      switch (node.name) {
        case 'a':
          return renderLink(node.attribs, children())
        case 'img':
          return renderImage(node.attribs, showImages)
        case 'table':
          return <div className='w-full overflow-x-auto'><table {...attributesToProps(node.attribs)}>{children()}</table></div>
        case 'ul':
          return <ul {...attributesToProps(node.attribs)} className='list-disc pl-5'>{children()}</ul>
        case 'ol':
          return <ol {...attributesToProps(node.attribs)} className='list-decimal pl-5'>{children()}</ol>
        default:
          return undefined
      }
    }
  }
  return options
}
