'use client'

import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef  = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const dot  = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    let mx = -200, my = -200, rx = -200, ry = -200
    let rafId: number

    const onMove = (e: MouseEvent) => { mx = e.clientX; my = e.clientY }

    const loop = () => {
      dot.style.transform  = `translate3d(${mx}px,${my}px,0)`
      rx += (mx - rx) * 0.1
      ry += (my - ry) * 0.1
      ring.style.transform = `translate3d(${rx}px,${ry}px,0)`
      rafId = requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    rafId = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <>
      {/* Immediate gold dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="fixed top-0 left-0 z-[9999] pointer-events-none hidden md:block"
        style={{ willChange: 'transform' }}
      >
        <div className="w-2.5 h-2.5 rounded-full bg-gold -translate-x-1/2 -translate-y-1/2" />
      </div>

      {/* Lagging ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="fixed top-0 left-0 z-[9998] pointer-events-none hidden md:block"
        style={{ willChange: 'transform' }}
      >
        <div className="w-10 h-10 rounded-full border border-gold/40 -translate-x-1/2 -translate-y-1/2" />
      </div>
    </>
  )
}
