'use client'

import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'

interface GalleryItem {
  id: number
  src: string
  label: string
  sub: string
  tall: boolean
}

export default function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [open, setOpen] = useState<number | null>(null)

  const close = useCallback(() => setOpen(null), [])
  const prev = useCallback(
    () => setOpen(i => (i !== null ? (i - 1 + items.length) % items.length : null)),
    [items.length],
  )
  const next = useCallback(
    () => setOpen(i => (i !== null ? (i + 1) % items.length : null)),
    [items.length],
  )

  // Keyboard navigation
  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, close, prev, next])

  // Lock body scroll while lightbox is open
  useEffect(() => {
    document.body.style.overflow = open !== null ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      {/* ── Masonry grid ── */}
      <div className="columns-2 md:columns-3 gap-3">
        {items.map((item, index) => (
          <motion.button
            key={item.id}
            className={`break-inside-avoid mb-3 block w-full relative overflow-hidden group cursor-pointer ${
              item.tall ? 'aspect-[3/4]' : 'aspect-square'
            }`}
            onClick={() => setOpen(index)}
            aria-label={`View ${item.label}`}
            initial={{ opacity: 0, scale: 0.88 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.65, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Image with zoom on hover */}
            <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-110">
              <Image
                src={item.src}
                alt={item.label}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
            </div>

            {/* Dark overlay + "View Look" label */}
            <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/40 transition-colors duration-500 flex items-center justify-center">
              <span className="font-sans text-[10px] tracking-widest uppercase text-ivory opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                View Look →
              </span>
            </div>

            {/* Bottom label */}
            <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 via-black/20 to-transparent group-hover:-translate-y-1 transition-transform duration-500">
              <p className="font-sans text-[10px] tracking-widest uppercase text-ivory font-medium text-left">
                {item.label}
              </p>
              <p className="font-sans text-[9px] tracking-wider text-white/60 mt-0.5 text-left">
                {item.sub}
              </p>
            </div>
          </motion.button>
        ))}
      </div>

      {/* ── Lightbox ── */}
      {open !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/95 backdrop-blur-sm"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label={items[open].label}
        >
          {/* Close button */}
          <button
            onClick={close}
            className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-ivory/10 hover:bg-ivory/25 text-ivory transition-colors duration-200"
            aria-label="Close"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>

          {/* Prev arrow */}
          <button
            onClick={e => { e.stopPropagation(); prev() }}
            className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-ivory/10 hover:bg-ivory/25 text-ivory transition-colors duration-200"
            aria-label="Previous image"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          {/* Next arrow */}
          <button
            onClick={e => { e.stopPropagation(); next() }}
            className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-ivory/10 hover:bg-ivory/25 text-ivory transition-colors duration-200"
            aria-label="Next image"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>

          {/* Image + caption — stopPropagation so clicking image doesn't close */}
          <div
            className="flex flex-col items-center px-16 md:px-24 w-full"
            onClick={e => e.stopPropagation()}
          >
            <div
              className="relative w-full max-w-2xl"
              style={{ height: 'min(80vh, 720px)' }}
            >
              <Image
                src={items[open].src}
                alt={items[open].label}
                fill
                className="object-contain"
                sizes="(max-width: 768px) 90vw, 672px"
                priority
              />
            </div>

            <div className="mt-5 text-center">
              <p className="font-serif text-ivory text-xl">{items[open].label}</p>
              <p className="font-sans text-ivory/40 text-[10px] tracking-widest uppercase mt-1">
                {items[open].sub}
              </p>
            </div>
          </div>

          {/* Counter */}
          <p className="absolute bottom-5 left-1/2 -translate-x-1/2 font-sans text-ivory/25 text-xs tracking-widest">
            {open + 1} / {items.length}
          </p>
        </div>
      )}
    </>
  )
}
