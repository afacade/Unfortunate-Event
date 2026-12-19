import Link from 'next/link'

import { ArchiveHashRedirect } from '@/components/ArchiveHashRedirect'
import { getSections, type Section } from '@/lib/site'

export const metadata = { title: 'Archive' }

// A section's cover is one wide image, or two images shown side by side.
function coverImages(s: Section) {
  return (s.cover.length ? s.cover : s.photos).slice(0, 2)
}
// Text that slides in on hover: the title, then each line of the subtitle.
function lines(s: Section) {
  return [s.title, ...(s.subtitle ? s.subtitle.split('\n').filter(Boolean) : [])]
}

export default async function ArchivePage() {
  const sections = await getSections()
  return (
    <main className="archive-page">
      <div id="archive">
        <h1 className="sr-only">Archive</h1>
        <ul className="archive-links">
          {sections.map((s) => {
            const imgs = coverImages(s)
            return (
              <li key={s.slug}>
                <Link href={'/archive/' + s.slug}>
                  <div className={'archive-links__image' + (imgs.length > 1 ? ' is-pair' : '')}>
                    {imgs.map((src, i) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img key={i} src={src} alt="" loading="lazy" />
                    ))}
                  </div>
                  <div className="archive-links__data">
                    {lines(s).map((l, i) => (
                      <span key={i}>{l}</span>
                    ))}
                  </div>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
      <ArchiveHashRedirect slugs={sections.map((s) => s.slug)} />
    </main>
  )
}
