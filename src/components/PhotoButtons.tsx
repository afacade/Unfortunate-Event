'use client'
import { useLightbox } from './Lightbox'

/** Archive gallery: a 2-column grid of photos that open in the lightbox. */
export function Collection({ photos }: { photos: string[] }) {
  const open = useLightbox()
  return (
    <div className="collection">
      {photos.map((p, i) => (
        <button key={i} className="collection__item" aria-label={'Open photo ' + (i + 1)} onClick={() => open(photos, i)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p} alt="" loading="lazy" />
        </button>
      ))}
    </div>
  )
}

/** Shop: the product photo, which opens all of the product's photos. */
export function ProductImage({ images, name }: { images: string[]; name: string }) {
  const open = useLightbox()
  return (
    <button className="product__img" aria-label={'View photos of ' + name} onClick={() => images.length && open(images, 0)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {images[0] && <img src={images[0]} alt={name} loading="lazy" />}
    </button>
  )
}
