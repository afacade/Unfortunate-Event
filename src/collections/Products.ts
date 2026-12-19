import type { CollectionConfig } from 'payload'

export const Products: CollectionConfig = {
  slug: 'products',
  labels: { singular: 'Product', plural: 'Products' },
  orderable: true,
  admin: {
    group: 'Content',
    useAsTitle: 'name',
    defaultColumns: ['name', 'price', 'soldOut', 'hidden'],
    description: 'Items on the SHOP page. Drag rows to reorder. Payment happens on Stripe.',
  },
  access: { read: () => true },
  fields: [
    { name: 'name', type: 'text', required: true },
    {
      name: 'price',
      type: 'text',
      required: true,
      admin: { description: 'Exactly as it should appear, e.g. "$45 CAD". The real charge is set in Stripe.' },
    },
    {
      name: 'images',
      label: 'Photos',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      admin: { description: 'The first photo is shown on the shop page; all of them open when it is clicked.' },
    },
    { name: 'description', type: 'textarea' },
    {
      name: 'stripeLink',
      label: 'Stripe Payment Link',
      type: 'text',
      admin: {
        description:
          'Paste the https://buy.stripe.com/... link from Stripe (Payment Links → New). Leave empty to show "Coming soon".',
      },
      validate: (value: unknown) => {
        if (!value) return true
        return /^https:\/\/\S+$/.test(String(value)) || 'Paste the full link, starting with https://'
      },
    },
    {
      name: 'soldOut',
      label: 'Sold out',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar', description: 'Shows "Sold out" instead of the Buy button.' },
    },
    {
      name: 'hidden',
      label: 'Hide from shop',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar', description: 'Keep the product saved but take it off the site.' },
    },
  ],
}
