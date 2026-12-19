// Matches a link to the current page, like the static site did (ARCHIVE stays
// underlined inside an archive gallery).
export function isCurrent(pathname: string, href: string): boolean {
  const h = href.replace(/\.html$/, '').split('#')[0].replace(/\/index$/, '/') || '/'
  if (h === '/' || h === '') return pathname === '/'
  return pathname === h || pathname.startsWith(h + '/')
}
