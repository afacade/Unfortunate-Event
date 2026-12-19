/**
 * Fills an empty CMS with the content of the old static site. Run once after the
 * first deploy (or use the button on the admin dashboard instead):
 *
 *   pnpm seed           # does nothing if archive sections already exist
 *   pnpm seed force     # wipes sections, products and media first, then re-imports
 */
import config from '@payload-config'
import { getPayload } from 'payload'

import { importLegacy } from './importLegacy'

const force = process.argv.includes('force') || process.env.SEED_FORCE === '1'

// Top-level await: `payload run` exits as soon as this module finishes loading.
try {
  const payload = await getPayload({ config })
  payload.logger.info(await importLegacy(payload, { force }))
  process.exit(0)
} catch (err) {
  console.error(err)
  process.exit(1)
}
