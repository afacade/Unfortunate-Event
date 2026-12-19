import { ICONS, type IconName } from './icons'

// The SVG strings are static constants from icons.ts, never user content.
export function Icon({ name }: { name: IconName }) {
  return <span style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: ICONS[name] }} />
}
