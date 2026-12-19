'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import type { NavLink, Socials } from '@/lib/site'
import { Icon } from './Icon'
import { isCurrent } from './nav'

const ORDER = ['youtube', 'soundcloud', 'tumblr', 'instagram'] as const

export function SocialLinks({ socials, includeMail }: { socials: Socials; includeMail?: boolean }) {
  return (
    <>
      {ORDER.filter((k) => socials[k]).map((k) => (
        <a key={k} className="icon" href={socials[k]} target="_blank" rel="noopener" aria-label={k}>
          <Icon name={k} />
        </a>
      ))}
      {includeMail && (
        <Link className="icon" href="/contact" aria-label="contact">
          <Icon name="mail" />
        </Link>
      )}
    </>
  )
}

export function Header({ brand, navLeft, socials }: { brand: string; navLeft: NavLink[]; socials: Socials }) {
  const pathname = usePathname() || '/'
  return (
    <header className="site-header">
      <nav className="bar">
        <div className="bar-left">
          {navLeft.map((l, i) => (
            <Link key={i} className={'navlink' + (isCurrent(pathname, l.href) ? ' is-current' : '')} href={l.href}>
              {l.label}
            </Link>
          ))}
        </div>
        <Link className="bar-logo" href="/" aria-label={brand + ' home'}>
          <Icon name="logo" />
        </Link>
        <div className="bar-right">
          <SocialLinks socials={socials} />
          <Link className="icon" href="/shop" aria-label="shop">
            <Icon name="bag" />
          </Link>
        </div>
      </nav>
    </header>
  )
}
