import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Admin user', plural: 'Admin users' },
  admin: {
    useAsTitle: 'email',
    group: 'Settings',
    description: 'People who can log in to this admin panel.',
  },
  auth: true,
  fields: [],
}
