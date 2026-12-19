'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { FormEvent } from 'react'

import type { Socials } from '@/lib/site'
import { SocialLinks } from './Header'
import { isCurrent } from './nav'

const LINKS: [string, string][] = [
  ['Home', '/'],
  ['Shop', '/shop'],
  ['Archive', '/archive'],
  ['Contact', '/contact'],
  ['Refund Policy', '/refund-policy'],
]

type Props = { brand: string; byline: string; email: string; socials: Socials; emailListAction: string }

export function Footer({ brand, byline, email, socials, emailListAction }: Props) {
  const pathname = usePathname() || '/'

  // No mailing service set up yet: open an email to the contact address instead.
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    if (emailListAction) return
    e.preventDefault()
    const addr = (e.currentTarget.elements.namedItem('email') as HTMLInputElement).value
    location.href =
      'mailto:' + email + '?subject=' + encodeURIComponent('Email list sign-up') +
      '&body=' + encodeURIComponent('Please add me to the email list: ' + addr)
  }

  return (
    <footer className="site-footer">
      <div className="foot-grid">
        <div className="foot-brand">
          <strong>{brand}</strong>
          <span>{byline}</span>
        </div>
        <form className="foot-list" method="post" action={emailListAction || undefined} onSubmit={onSubmit}>
          <strong>EMAIL LIST</strong>
          <span>RECEIVE FIRST ACCESS/NEWS/UPDATES</span>
          <input type="email" name="email" placeholder="Email" required aria-label="Email" />
          <button type="submit">Subscribe</button>
        </form>
        <div className="foot-social">
          <SocialLinks socials={socials} includeMail={Boolean(email)} />
        </div>
      </div>
      <div className="foot-links">
        {LINKS.map(([label, href]) => (
          <Link key={href} href={href} className={isCurrent(pathname, href) ? 'is-current' : undefined}>
            {label}
          </Link>
        ))}
      </div>
    </footer>
  )
}
