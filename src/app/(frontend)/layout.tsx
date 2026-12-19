import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { LightboxProvider } from '@/components/Lightbox'
import { getSite } from '@/lib/site'
import './site.css'

// Pages read from the CMS on every request, so edits in the admin show up immediately
// (and the Docker build doesn't need a database).
export const dynamic = 'force-dynamic'

const DESCRIPTION =
  'Register with your email to receive first access to items, news and updates, as well as special promotions and offers.'

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSite()
  return {
    title: { default: s.brand, template: `%s — ${s.brand}` },
    description: DESCRIPTION,
    icons: { icon: { url: '/favicon.svg', type: 'image/svg+xml' } },
  }
}

export default async function FrontendLayout({ children }: { children: ReactNode }) {
  const s = await getSite()
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Afacad:wght@400;600;700&family=Roboto:wght@400&family=Montserrat:wght@800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <LightboxProvider>
          <Header brand={s.brand} navLeft={s.navLeft} socials={s.socials} />
          {children}
          <Footer
            brand={s.brand}
            byline={s.byline}
            email={s.email}
            socials={s.socials}
            emailListAction={s.emailListAction}
          />
        </LightboxProvider>
      </body>
    </html>
  )
}
