import { withPayload } from '@payloadcms/next/withPayload'

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Self-contained server bundle for the Docker image.
  output: 'standalone',
  // Old static-site addresses keep working.
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/:page(shop|archive|contact|refund-policy).html', destination: '/:page', permanent: true },
    ]
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
