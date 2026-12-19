import type { Payload } from 'payload'

import { ImportButton } from './ImportButton'

/** Dashboard panel shown only while the archive is still empty (fresh install). */
export async function ImportPanel({ payload }: { payload: Payload }) {
  const { totalDocs } = await payload.count({ collection: 'archive-sections' })
  if (totalDocs > 0) return null
  return (
    <div style={{ border: '1px solid var(--theme-elevation-150)', borderRadius: 4, padding: 20, marginBottom: 30 }}>
      <h3 style={{ margin: '0 0 8px' }}>The site is empty</h3>
      <p style={{ margin: '0 0 14px' }}>
        Import the archive sections, products, photos, video and settings from the old site. You can edit or delete
        any of it afterwards.
      </p>
      <ImportButton />
    </div>
  )
}
