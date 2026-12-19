import { Hero } from '@/components/Sphere'
import { getSite } from '@/lib/site'

export default async function HomePage() {
  const s = await getSite()
  return (
    <main>
      <Hero images={s.sphereImages} video={s.heroVideo} poster={s.heroPoster} />
    </main>
  )
}
