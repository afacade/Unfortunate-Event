'use client'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

/** Old links looked like /archive#visual-art; send them to /archive/visual-art. */
export function ArchiveHashRedirect({ slugs }: { slugs: string[] }) {
  const router = useRouter()
  useEffect(() => {
    const slug = decodeURIComponent(location.hash.slice(1))
    if (slug && slugs.includes(slug)) router.replace('/archive/' + encodeURIComponent(slug))
  }, [slugs, router])
  return null
}
