export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center bg-adire-dark overflow-hidden"
    >
      {/*
        Background: replace with a Next.js <Image> component.
        Suggested: editorial shot of a model in Adire/Ankara/Asooke with dramatic lighting.
        Add className="object-cover" and fill prop.
      */}

      {/* ── Textile pattern overlay (Adire resist-dye + woven thread suggestion) ── */}
      {/* Dot grid — evokes circular Adire tie-dye resist marks */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(255,255,255,0.07) 1.5px, transparent 1.5px)',
          backgroundSize: '28px 28px',
        }}
      />
      {/* Diagonal golden threads — suggests Asooke woven warp */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'repeating-linear-gradient(60deg, rgba(212,160,32,0.05) 0px, rgba(212,160,32,0.05) 1px, transparent 1px, transparent 28px)',
        }}
      />
      {/* Vignette — keeps focus on the text */}
      <div className="absolute inset-0 bg-gradient-to-r from-adire-dark via-adire-dark/80 to-transparent pointer-events-none" />

      {/* ── Geometric Adire ring decorations ── */}
      <div className="absolute top-0 right-0 w-[640px] h-[640px] rounded-full border border-gold/10 -translate-y-1/3 translate-x-1/3 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[420px] h-[420px] rounded-full border border-ankara/12 -translate-y-1/3 translate-x-1/3 pointer-events-none" />
      <div className="absolute top-0 right-0 w-[220px] h-[220px] rounded-full bg-ankara/8 -translate-y-1/3 translate-x-1/3 pointer-events-none" />

      {/* Fabric colour strip — desktop only */}
      <div aria-hidden="true" className="hidden lg:block absolute right-0 top-0 bottom-0 w-56 pointer-events-none">
        <div className="absolute inset-0 flex flex-col">
          <div className="flex-1 bg-adire/50" />
          <div className="flex-1 bg-ankara/40" />
          <div className="flex-1 bg-gold/35" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-adire-dark via-adire-dark/60 to-transparent" />
      </div>

      {/* Bottom gradient accent — the three fabric colours */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-adire via-ankara to-gold" />

      {/* ── Main content ── */}
      <div className="relative section-container py-32 md:py-0">
        <p className="eyebrow text-gold mb-6">Adire · Ankara · Asooke</p>

        <h1 className="font-serif leading-none mb-8">
          <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-ivory">
            Wear Your Culture,
          </span>
          <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-gold italic">
            Own Your Style
          </span>
        </h1>

        <p className="font-sans text-ivory/60 text-base md:text-lg max-w-xl mb-10 leading-relaxed">
          SolaStyleNG is a Nigerian ready-to-wear brand celebrating the richness of African
          textiles — transformed into bold, modern fashion for women who wear their heritage with pride.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <a href="#collections" className="btn-primary">
            Shop the Collection
          </a>
          <a href="#about" className="btn-outline">
            Our Story
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-ivory/30">
        <span className="font-sans text-[10px] tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-ivory/30 to-transparent animate-pulse" />
      </div>
    </section>
  )
}
