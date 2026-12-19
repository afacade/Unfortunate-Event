import 'server-only'
import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

import type { ArchiveSection, Media, Product, SiteSetting } from '../payload-types'

export type NavLink = { label: string; href: string }
export type Socials = { youtube?: string; soundcloud?: string; tumblr?: string; instagram?: string }

export type Site = {
  brand: string
  byline: string
  email: string
  navLeft: NavLink[]
  socials: Socials
  heroVideo?: string
  heroPoster?: string
  sphereImages: string[]
  emailListAction: string
  refundPolicy: string
}

export type Section = { slug: string; title: string; subtitle: string; photos: string[]; cover: string[] }
export type Item = {
  id: string | number
  name: string
  price: string
  images: string[]
  description: string
  stripeLink: string
  soldOut: boolean
}

const payload = cache(async () => getPayload({ config }))

// Files served by this site are linked with a relative address (/api/media/file/...),
// so they work behind any proxy or domain without mixed http/https content.
export function url(m: number | Media | null | undefined): string | undefined {
  if (!m || typeof m !== 'object' || !m.url) return undefined
  const match = m.url.match(/^https?:\/\/[^/]+(\/api\/media\/file\/.*)$/)
  return match ? match[1] : m.url
}
function urls(list: (number | Media)[] | null | undefined): string[] {
  return (list || []).map(url).filter((u): u is string => Boolean(u))
}

export const getSite = cache(async (): Promise<Site> => {
  const p = await payload()
  const s = (await p.findGlobal({ slug: 'site-settings', depth: 1 })) as SiteSetting
  return {
    brand: s.brand || '4VR',
    byline: s.byline || '',
    email: s.email || '',
    navLeft: (s.navLeft || []).map((l) => ({ label: l.label, href: l.href })),
    socials: {
      youtube: s.socials?.youtube || undefined,
      soundcloud: s.socials?.soundcloud || undefined,
      tumblr: s.socials?.tumblr || undefined,
      instagram: s.socials?.instagram || undefined,
    },
    heroVideo: url(s.heroVideo),
    heroPoster: url(s.heroPoster),
    sphereImages: urls(s.sphereImages),
    emailListAction: s.emailListAction || '',
    refundPolicy: s.refundPolicy || '',
  }
})

function toSection(d: ArchiveSection): Section {
  return {
    slug: d.slug || String(d.id),
    title: d.title,
    subtitle: d.subtitle || '',
    photos: urls(d.photos),
    cover: urls(d.cover),
  }
}

export const getSections = cache(async (): Promise<Section[]> => {
  const p = await payload()
  const res = await p.find({ collection: 'archive-sections', depth: 1, limit: 200, sort: '_order' })
  return res.docs.map(toSection)
})

export const getSection = cache(async (slug: string): Promise<Section | null> => {
  const p = await payload()
  const res = await p.find({
    collection: 'archive-sections',
    depth: 1,
    limit: 1,
    where: { slug: { equals: slug } },
  })
  return res.docs[0] ? toSection(res.docs[0]) : null
})

export const getProducts = cache(async (): Promise<Item[]> => {
  const p = await payload()
  const res = await p.find({
    collection: 'products',
    depth: 1,
    limit: 200,
    sort: '_order',
    where: { hidden: { not_equals: true } },
  })
  return res.docs.map((d: Product) => ({
    id: d.id,
    name: d.name,
    price: d.price,
    images: urls(d.images),
    description: d.description || '',
    stripeLink: d.stripeLink || '',
    soldOut: Boolean(d.soldOut),
  }))
})
