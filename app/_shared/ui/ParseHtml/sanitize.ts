import DOMPurify from 'isomorphic-dompurify'

/**
 * Cleans HTML written by strangers. Only the tags and attributes below survive,
 * so an email can't imitate or cover the app, or load anything except images.
 * Don't add USE_PROFILES here: it makes DOMPurify ignore both lists.
 */
export function sanitizeHtml(html: string) {
  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS: [
      '#text', 'a', 'abbr', 'address', 'article', 'b', 'bdi', 'bdo', 'blockquote', 'br',
      'caption', 'center', 'cite', 'code', 'col', 'colgroup', 'dd', 'del', 'details', 'div',
      'dl', 'dt', 'em', 'figcaption', 'figure', 'font', 'footer', 'h1', 'h2', 'h3', 'h4',
      'h5', 'h6', 'header', 'hr', 'i', 'img', 'ins', 'kbd', 'li', 'main', 'mark', 'ol', 'p',
      'pre', 'q', 's', 'section', 'small', 'span', 'strike', 'strong', 'sub', 'summary',
      'sup', 'table', 'tbody', 'td', 'tfoot', 'th', 'thead', 'time', 'tr', 'tt', 'u', 'ul', 'wbr'
    ],
    ALLOWED_ATTR: [
      'href', 'src', 'alt', 'title', 'width', 'height', 'colspan', 'rowspan',
      'scope', 'lang', 'dir', 'datetime', 'start', 'reversed', 'open'
    ],
    ALLOW_DATA_ATTR: false,
    ALLOW_ARIA_ATTR: false
  })
}

/** Images inside the email itself are safe. All others contact the sender's server. */
export const isRemoteImage = (src: string) => !/^data:image\//i.test(src)

export const hasRemoteImages = (cleanHtml: string) =>
  /<img\b(?:[^>"]|"[^"]*")*?\ssrc="(?!data:image\/)/i.test(cleanHtml)
