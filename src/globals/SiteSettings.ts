import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site settings',
  admin: {
    group: 'Settings',
    description: 'Brand, links, homepage video and sphere photos, email list and refund policy.',
  },
  access: { read: () => true },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Homepage',
          fields: [
            {
              name: 'heroVideo',
              label: 'Background video',
              type: 'upload',
              relationTo: 'media',
              admin: { description: 'Short, muted, looping MP4. Keep it small (under ~10 MB) so the page loads fast.' },
            },
            {
              name: 'heroPoster',
              label: 'Video placeholder image',
              type: 'upload',
              relationTo: 'media',
              admin: { description: 'Shown while the video loads.' },
            },
            {
              name: 'sphereImages',
              label: 'Sphere photos',
              type: 'upload',
              relationTo: 'media',
              hasMany: true,
              admin: {
                description: 'Photos that tile the spinning sphere. They repeat until the sphere is full, so any number works.',
              },
            },
          ],
        },
        {
          label: 'Brand & links',
          fields: [
            { name: 'brand', type: 'text', required: true, defaultValue: '4VR' },
            { name: 'byline', type: 'text', defaultValue: 'by unfortunatevent' },
            {
              name: 'email',
              label: 'Contact email',
              type: 'email',
              required: true,
              admin: { description: 'Used on the Contact page and for email list sign-ups.' },
            },
            {
              name: 'navLeft',
              label: 'Top-left menu',
              type: 'array',
              admin: { description: 'Buttons on the left of the top bar, e.g. SHOP → /shop, ARCHIVE → /archive.' },
              fields: [
                { name: 'label', type: 'text', required: true },
                { name: 'href', label: 'Link', type: 'text', required: true },
              ],
            },
            {
              name: 'socials',
              label: 'Social links',
              type: 'group',
              admin: { description: 'Leave a link empty to hide that icon.' },
              fields: [
                { name: 'youtube', label: 'YouTube', type: 'text' },
                { name: 'soundcloud', label: 'SoundCloud', type: 'text' },
                { name: 'tumblr', label: 'Tumblr', type: 'text' },
                { name: 'instagram', label: 'Instagram', type: 'text' },
              ],
            },
          ],
        },
        {
          label: 'Email list & policy',
          fields: [
            {
              name: 'emailListAction',
              label: 'Email list form URL',
              type: 'text',
              admin: {
                description:
                  'The form address from your mailing service (Mailchimp, Buttondown, Formspree...). Leave empty and sign-ups open an email to the contact address instead.',
              },
            },
            { name: 'refundPolicy', label: 'Refund policy', type: 'textarea' },
          ],
        },
      ],
    },
  ],
}
