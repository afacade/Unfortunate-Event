import type { Endpoint } from 'payload'

import { importLegacy } from '../seed/importLegacy'

/** POST /api/import-legacy — logged-in admins only. Used by the dashboard button. */
export const importLegacyEndpoint: Endpoint = {
  path: '/import-legacy',
  method: 'post',
  handler: async (req) => {
    if (!req.user) return Response.json({ message: 'Please log in first.' }, { status: 401 })
    try {
      const message = await importLegacy(req.payload)
      return Response.json({ message })
    } catch (err) {
      req.payload.logger.error(err)
      return Response.json({ message: 'Import failed: ' + (err as Error).message }, { status: 500 })
    }
  },
}
