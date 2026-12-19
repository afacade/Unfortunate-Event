'use client'
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'

type Open = (list: string[], idx?: number) => void
const Ctx = createContext<Open>(() => {})

/** Full-screen photo viewer used by the sphere, archive galleries and shop. */
export function LightboxProvider({ children }: { children: ReactNode }) {
  const [list, setList] = useState<string[]>([])
  const [idx, setIdx] = useState(0)
  const [open, setOpen] = useState(false)

  const openLightbox = useCallback<Open>((l, i = 0) => {
    setList(l)
    setIdx(i)
    setOpen(true)
  }, [])
  const close = useCallback(() => setOpen(false), [])
  const step = useCallback((d: number) => setIdx((i) => (i + d + list.length) % list.length), [list.length])

  useEffect(() => {
    document.documentElement.classList.toggle('lb-lock', open)
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowLeft') step(-1)
      if (e.key === 'ArrowRight') step(1)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, close, step])

  return (
    <Ctx.Provider value={openLightbox}>
      {children}
      {list.length > 0 && (
        <div
          className={'lightbox' + (open ? ' open' : '') + (list.length < 2 ? ' single' : '')}
          onClick={(e) => {
            if (e.target === e.currentTarget) close()
          }}
        >
          <button className="lb-close" aria-label="Close" onClick={close}>
            ×
          </button>
          <button className="lb-prev" aria-label="Previous" onClick={(e) => { e.stopPropagation(); step(-1) }}>
            ‹
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={list[idx]} alt="" />
          <button className="lb-next" aria-label="Next" onClick={(e) => { e.stopPropagation(); step(1) }}>
            ›
          </button>
          <div className="lb-count">{list.length > 1 ? `${idx + 1} / ${list.length}` : ''}</div>
        </div>
      )}
    </Ctx.Provider>
  )
}

export const useLightbox = () => useContext(Ctx)
