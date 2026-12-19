import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Collection } from '@/components/PhotoButtons'
import { getSection } from '@/lib/site'

type Args = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Args) {
  const s = await getSection((await params).slug)
  return { title: s ? `${s.title} — Archive` : 'Archive' }
}

export default async function GalleryPage({ params }: Args) {
  const s = await getSection((await params).slug)
  if (!s) notFound()
  return (
    <main className="archive-page">
      <div id="archive">
        <header className="collection-head">
          <Link className="back" href="/archive">
            ← ARCHIVE
          </Link>
          <h1>{s.title}</h1>
          {s.subtitle && <p>{s.subtitle.replace(/\n/g, ' ')}</p>}
        </header>
        <Collection photos={s.photos} />
        <p className="collection-foot">
          <Link className="back" href="/archive">
            ← BACK TO ARCHIVE
          </Link>
        </p>
      </div>
    </main>
  )
}
