/**
 * Imports the old static site's content (seed/legacy-config.js plus the photos and
 * video in seed/) into an empty CMS. Used by `pnpm seed` and by the
 * "Import content from the old site" button on the admin dashboard.
 */
import fs from 'fs'
import path from 'path'
import vm from 'vm'
import type { Payload } from 'payload'

// turbopackIgnore: these files are copied into the Docker image separately, not bundled.
const SEED = process.env.SEED_DIR || path.join(/*turbopackIgnore: true*/ process.cwd(), 'seed')

type Legacy = {
  brand: string
  byline: string
  email: string
  navLeft: { label: string; href: string }[]
  socials: Record<string, string>
  hero: { video?: string; poster?: string }
  sphere: { images: string[] }
  archive: { sections: { slug: string; title: string; subtitle?: string; photos: string[]; cover?: string | string[] }[] }
  shop: {
    products: {
      name: string
      price: string
      images: string[]
      description?: string
      stripeLink?: string
      soldOut?: boolean
    }[]
  }
  emailListAction: string
  refundPolicy: string
}

function loadLegacy(): Legacy {
  const code = fs.readFileSync(/*turbopackIgnore: true*/ path.join(/*turbopackIgnore: true*/ SEED, 'legacy-config.js'), 'utf8')
  const sandbox: { window: { SITE?: Legacy } } = { window: {} }
  vm.runInNewContext(code, sandbox)
  if (!sandbox.window.SITE) throw new Error('seed/legacy-config.js did not define window.SITE')
  return sandbox.window.SITE
}

// "assets/images/photos/01.jpg" in the old config → seed/images/photos/01.jpg
function localFile(p: string): string {
  return path.join(/*turbopackIgnore: true*/ SEED, p.replace(/^assets\//, ''))
}

// "shop.html" → "/shop", "index.html" → "/"
function cleanHref(href: string): string {
  if (/^[a-z]+:/i.test(href)) return href
  const h = href.replace(/\.html/, '').replace(/^\/?/, '/')
  return h === '/index' ? '/' : h
}

export async function importLegacy(payload: Payload, { force = false } = {}): Promise<string> {
  const existing = await payload.count({ collection: 'archive-sections' })
  if (existing.totalDocs > 0 && !force) {
    return 'Archive sections already exist, so nothing was imported.'
  }
  if (force) {
    payload.logger.info('Removing existing sections, products and media...')
    for (const collection of ['archive-sections', 'products', 'media'] as const) {
      await payload.delete({ collection, where: { id: { exists: true } } })
    }
  }

  const site = loadLegacy()
  const media = new Map<string, number>()

  async function upload(p: string | undefined): Promise<number | undefined> {
    if (!p) return undefined
    if (media.has(p)) return media.get(p)
    const filePath = localFile(p)
    if (!fs.existsSync(/*turbopackIgnore: true*/ filePath)) {
      payload.logger.warn(`Missing file, skipped: ${p}`)
      return undefined
    }
    const doc = await payload.create({ collection: 'media', data: {}, filePath })
    media.set(p, doc.id as number)
    payload.logger.info(`Uploaded ${path.basename(filePath)}`)
    return doc.id as number
  }
  const uploadAll = async (list: string[] = []) =>
    (await Promise.all(list.map(upload))).filter((id): id is number => id !== undefined)

  // Upload one at a time so names stay predictable.
  for (const p of [site.hero.poster, site.hero.video, ...site.sphere.images]) await upload(p)

  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      brand: site.brand,
      byline: site.byline,
      email: site.email,
      navLeft: site.navLeft.map((l) => ({ label: l.label, href: cleanHref(l.href) })),
      socials: {
        youtube: site.socials.youtube || '',
        soundcloud: site.socials.soundcloud || '',
        tumblr: site.socials.tumblr || '',
        instagram: site.socials.instagram || '',
      },
      heroVideo: await upload(site.hero.video),
      heroPoster: await upload(site.hero.poster),
      sphereImages: await uploadAll(site.sphere.images),
      emailListAction: site.emailListAction || '',
      refundPolicy: site.refundPolicy || '',
    },
  })
  payload.logger.info('Site settings saved')

  for (const s of site.archive.sections) {
    for (const p of s.photos) await upload(p)
    const cover = Array.isArray(s.cover) ? s.cover : s.cover ? [s.cover] : []
    await payload.create({
      collection: 'archive-sections',
      data: {
        title: s.title,
        slug: s.slug,
        subtitle: s.subtitle || '',
        photos: await uploadAll(s.photos),
        cover: await uploadAll(cover),
      },
    })
    payload.logger.info(`Archive section: ${s.title}`)
  }

  for (const p of site.shop.products) {
    for (const img of p.images) await upload(img)
    await payload.create({
      collection: 'products',
      data: {
        name: p.name,
        price: p.price,
        images: await uploadAll(p.images),
        description: p.description || '',
        stripeLink: p.stripeLink || '',
        soldOut: Boolean(p.soldOut),
      },
    })
    payload.logger.info(`Product: ${p.name}`)
  }

  return `Imported ${site.archive.sections.length} archive sections, ${site.shop.products.length} products and ${media.size} files.`
}
