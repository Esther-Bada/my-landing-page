'use client'

import { motion } from 'framer-motion'

function AnimatedLine({
  text,
  className,
  baseDelay = 0,
}: {
  text: string
  className?: string
  baseDelay?: number
}) {
  return (
    <span className={className} aria-label={text}>
      {text.split('').map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 64 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.65,
            delay: baseDelay + i * 0.032,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block"
        >
          {char === ' ' ? ' ' : char}
        </motion.span>
      ))}
    </span>
  )
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-end bg-adire-dark overflow-hidden"
    >
      {/* Adire dot grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(255,255,255,0.07) 1.5px, transparent 1.5px)',
          backgroundSize: '28px 28px',
        }}
      />
      {/* Diagonal gold threads */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'repeating-linear-gradient(60deg, rgba(212,160,32,0.05) 0px, rgba(212,160,32,0.05) 1px, transparent 1px, transparent 28px)',
        }}
      />
      {/* Vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-adire-dark via-adire-dark/50 to-adire-dark/20 pointer-events-none" />

      {/* Geometric rings — top right corner */}
      <div className="absolute top-0 right-0 w-[640px] h-[640px] rounded-full border border-gold/10 -translate-y-1/3 translate-x-1/3 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[420px] h-[420px] rounded-full border border-ankara/10 -translate-y-1/3 translate-x-1/3 pointer-events-none" />

      {/* Eyebrow label */}
      <motion.p
        className="eyebrow text-gold absolute top-24 md:top-28 left-6 lg:left-12"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      >
        Adire · Ankara · Asooke
      </motion.p>

      {/* Main editorial headline */}
      <div className="relative section-container pb-32 md:pb-28 pt-28 md:pt-44">
        <h1
          className="font-serif leading-[0.9] tracking-tight mb-8 md:mb-14 select-none"
          style={{ fontSize: 'clamp(34px, 10vw, 140px)' }}
        >
          {/* Line 1 — left aligned, ivory */}
          <span className="block text-left">
            <AnimatedLine text="Wear Your Culture," className="text-ivory" baseDelay={0.3} />
          </span>
          {/* Line 2 — right aligned, gold italic */}
          <span className="block text-right mt-2">
            <AnimatedLine text="Own Your Style" className="text-gold italic" baseDelay={0.95} />
          </span>
        </h1>

        {/* Sub-copy + CTAs */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 md:gap-8">
          <motion.p
            className="font-sans text-ivory/50 text-sm md:text-base max-w-xs leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.85, ease: [0.22, 1, 0.36, 1] }}
          >
            Nigerian ready-to-wear celebrating Adire, Ankara &amp; Asooke — bold African
            heritage for the modern woman.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 2.05, ease: [0.22, 1, 0.36, 1] }}
          >
            <a href="#collections" className="btn-primary">
              Shop the Collection
            </a>
            <a href="#about" className="btn-outline">
              Our Story
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom colour accent bar */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-adire via-ankara to-gold" />

      {/* Scroll indicator — right side, vertical */}
      <motion.div
        className="absolute bottom-8 right-6 lg:right-12 hidden md:flex flex-col items-center gap-2 text-ivory/25"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.4 }}
      >
        <div className="w-px h-10 bg-gradient-to-b from-transparent to-ivory/30 animate-pulse" />
        <span
          className="font-sans text-[9px] tracking-widest uppercase"
          style={{ writingMode: 'vertical-lr' }}
        >
          Scroll
        </span>
      </motion.div>
    </section>
  )
}
