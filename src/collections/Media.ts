import path from 'path'
import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Photo or video', plural: 'Photos & videos' },
  admin: {
    group: 'Content',
    description:
      'Every photo and video used on the site. You can also upload straight from an archive section or product.',
  },
  access: {
    // Anyone can view uploaded files (they are shown on the public site).
    read: () => true,
  },
  upload: {
    // Local disk by default. In Docker this folder is a persistent volume.
    staticDir: process.env.MEDIA_DIR || path.resolve(/*turbopackIgnore: true*/ process.cwd(), 'media'),
    mimeTypes: ['image/*', 'video/*'],
    // Small preview for the admin panel only. The site shows the original file,
    // so animated GIFs keep moving.
    imageSizes: [{ name: 'thumbnail', width: 400 }],
    adminThumbnail: 'thumbnail',
    focalPoint: false,
    crop: false,
  },
  fields: [
    {
      name: 'alt',
      label: 'Description (optional)',
      type: 'text',
      admin: { description: 'A few words describing the photo, for screen readers and search engines.' },
    },
  ],
}
