import path from 'path'
import { fileURLToPath } from 'url'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { s3Storage } from '@payloadcms/storage-s3'
import { buildConfig } from 'payload'
import sharp from 'sharp'

import { ArchiveSections } from './collections/ArchiveSections'
import { Media } from './collections/Media'
import { Products } from './collections/Products'
import { Users } from './collections/Users'
import { importLegacyEndpoint } from './endpoints/importLegacy'
import { SiteSettings } from './globals/SiteSettings'
import { migrations } from './migrations'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

// Optional: store uploads in Hetzner Object Storage (or any S3-compatible bucket)
// instead of the server's disk. Turned on only when S3_BUCKET is set.
const useS3 = Boolean(process.env.S3_BUCKET)

export default buildConfig({
  serverURL: process.env.SERVER_URL || '',
  admin: {
    user: Users.slug,
    meta: { titleSuffix: ' — 4VR admin' },
    avatar: 'default',
    components: {
      beforeDashboard: ['/components/admin/ImportPanel#ImportPanel'],
    },
    importMap: { baseDir: path.resolve(dirname) },
  },
  collections: [ArchiveSections, Products, Media, Users],
  globals: [SiteSettings],
  endpoints: [importLegacyEndpoint],
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL || '' },
    // In production the schema is created/updated by the migrations in
    // src/migrations, which run automatically when the server starts.
    prodMigrations: migrations,
  }),
  upload: {
    limits: { fileSize: 200 * 1024 * 1024 }, // 200 MB, enough for a hero video
  },
  sharp,
  plugins: useS3
    ? [
        s3Storage({
          collections: { media: true },
          bucket: process.env.S3_BUCKET as string,
          config: {
            endpoint: process.env.S3_ENDPOINT, // e.g. https://fsn1.your-objectstorage.com
            region: process.env.S3_REGION || 'auto',
            forcePathStyle: true,
            credentials: {
              accessKeyId: process.env.S3_ACCESS_KEY_ID as string,
              secretAccessKey: process.env.S3_SECRET_ACCESS_KEY as string,
            },
          },
        }),
      ]
    : [],
})
