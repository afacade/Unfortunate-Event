import type { CollectionConfig } from 'payload'

import { slugify } from '../lib/slugify'

export const ArchiveSections: CollectionConfig = {
  slug: 'archive-sections',
  labels: { singular: 'Archive section', plural: 'Archive sections' },
  // Drag the handle in the list to change the order on the archive page.
  orderable: true,
  admin: {
    group: 'Content',
    useAsTitle: 'title',
    defaultColumns: ['title', 'subtitle', 'updatedAt'],
    description:
      'Each section is one wide tile on the ARCHIVE page and opens its own photo gallery. Drag rows to reorder.',
  },
  access: { read: () => true },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      admin: { description: 'Shown when someone hovers the tile, and at the top of the gallery.' },
    },
    {
      name: 'subtitle',
      type: 'textarea',
      admin: {
        description: 'Optional. Each line slides in under the title on hover, e.g. "Autumn / Winter" then "Collection".',
      },
    },
    {
      name: 'photos',
      label: 'Gallery photos',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      required: true,
      minRows: 1,
      admin: { description: 'The photos in the gallery, in order. Drag to reorder.' },
    },
    {
      name: 'cover',
      label: 'Cover photo(s)',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      maxRows: 2,
      admin: {
        description:
          'Optional. One wide photo, or two shown side by side. Leave empty to use the first two gallery photos.',
      },
    },
    {
      name: 'slug',
      label: 'Link name',
      type: 'text',
      unique: true,
      index: true,
      admin: {
        position: 'sidebar',
        description: 'The end of the web address, e.g. /archive/visual-art. Filled in from the title if left empty.',
      },
      hooks: {
        beforeValidate: [
          ({ value, data }) => slugify(typeof value === 'string' && value ? value : (data?.title as string) || ''),
        ],
      },
    },
  ],
}
