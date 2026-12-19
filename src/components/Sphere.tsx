'use client'
/* Homepage hero: background video + spinning photo sphere built with CSS 3D
   transforms. Drag to spin, click a photo to open it. Ported 1:1 from the
   static site's sphere.js. */
import { useEffect, useRef } from 'react'

import { useLightbox } from './Lightbox'

type Props = { images: string[]; video?: string; poster?: string }

export function Hero({ images, video, poster }: Props) {
  const stageRef = useRef<HTMLDivElement>(null)
  const openLightbox = useLightbox()

  useEffect(() => {
    const stage = stageRef.current
    if (!stage || !images.length) return

    const ball = document.createElement('div')
    ball.className = 'sphere'
    stage.appendChild(ball)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    function layout() {
      ball.innerHTML = ''
      const size = stage!.clientWidth // stage is square
      const R = size / 2
      const rows = 11 // latitude rings, pole to pole
      const latStep = 180 / (rows + 1)
      const tileH = ((Math.PI * R) / (rows + 1)) * 0.82
      let n = 0
      for (let r = 1; r <= rows; r++) {
        const lat = -90 + r * latStep
        const ringR = R * Math.cos((lat * Math.PI) / 180)
        const count = Math.max(4, Math.round((2 * Math.PI * ringR) / (tileH * 1.08)))
        const tileW = ((2 * Math.PI * ringR) / count) * 0.86
        for (let i = 0; i < count; i++) {
          const lon = (360 / count) * i + (r % 2 ? 0 : 180 / count)
          const t = document.createElement('button')
          t.className = 'tile'
          t.style.width = tileW + 'px'
          t.style.height = tileH + 'px'
          t.style.marginLeft = -tileW / 2 + 'px'
          t.style.marginTop = -tileH / 2 + 'px'
          t.style.transform = 'rotateY(' + lon + 'deg) rotateX(' + -lat + 'deg) translateZ(' + R + 'px)'
          t.dataset.idx = String(n % images.length)
          t.setAttribute('aria-label', 'Open photo')
          const img = document.createElement('img')
          img.src = images[n % images.length]
          img.alt = ''
          img.loading = 'lazy'
          img.draggable = false
          t.appendChild(img)
          ball.appendChild(t)
          n++
        }
      }
    }

    /* rotation + drag with a little inertia */
    let rotY = 0, rotX = -8, velY = reduced ? 0 : 0.12, velX = 0
    const baseVel = reduced ? 0 : 0.12
    let dragging = false, moved = 0, lastX = 0, lastY = 0
    let raf = 0

    function frame() {
      if (!dragging) {
        rotY += velY
        rotX += velX
        velY += (baseVel - velY) * 0.02 // ease back to the idle spin
        velX *= 0.94
        rotX += (-8 - rotX) * 0.02 // drift back to the resting tilt
      }
      ball.style.transform = 'rotateX(' + rotX + 'deg) rotateY(' + rotY + 'deg)'
      raf = requestAnimationFrame(frame)
    }

    const down = (e: PointerEvent) => {
      dragging = true; moved = 0; lastX = e.clientX; lastY = e.clientY
      stage.setPointerCapture(e.pointerId)
    }
    const move = (e: PointerEvent) => {
      if (!dragging) return
      const dx = e.clientX - lastX, dy = e.clientY - lastY
      moved += Math.abs(dx) + Math.abs(dy)
      rotY += dx * 0.35
      rotX = Math.max(-60, Math.min(60, rotX - dy * 0.35))
      velY = dx * 0.35; velX = -dy * 0.2
      lastX = e.clientX; lastY = e.clientY
    }
    const end = (e: PointerEvent) => {
      if (!dragging) return
      dragging = false
      if (moved < 6) {
        // treat as a click on whatever tile is under the pointer
        const el = document.elementFromPoint(e.clientX, e.clientY)
        const tile = el && (el.closest('.tile') as HTMLElement | null)
        if (tile) openLightbox(images, +(tile.dataset.idx || 0))
      }
    }
    const cancel = () => { dragging = false }
    const key = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (e.key === 'Enter' && t.classList.contains('tile')) {
        e.preventDefault()
        openLightbox(images, +(t.dataset.idx || 0))
      }
    }
    let rt: ReturnType<typeof setTimeout>
    const resize = () => { clearTimeout(rt); rt = setTimeout(layout, 150) }

    stage.addEventListener('pointerdown', down)
    stage.addEventListener('pointermove', move)
    stage.addEventListener('pointerup', end)
    stage.addEventListener('pointercancel', cancel)
    stage.addEventListener('keydown', key)
    window.addEventListener('resize', resize)
    layout()
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(rt)
      stage.removeEventListener('pointerdown', down)
      stage.removeEventListener('pointermove', move)
      stage.removeEventListener('pointerup', end)
      stage.removeEventListener('pointercancel', cancel)
      stage.removeEventListener('keydown', key)
      window.removeEventListener('resize', resize)
      ball.remove()
    }
  }, [images, openLightbox])

  return (
    <section className="hero">
      <video id="hero-video" autoPlay muted loop playsInline preload="auto" src={video} poster={poster} />
      <div ref={stageRef} className="sphere-stage" aria-label="Photo sphere. Drag to spin, click a photo to open it." />
    </section>
  )
}
