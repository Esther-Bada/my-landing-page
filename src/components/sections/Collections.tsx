'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import FadeIn from '@/components/ui/FadeIn'

const collections = [
  {
    name: 'Adire Edit',
    image: '/images/outfit1.jpg',
    tagline: 'Rooted in Tradition',
    description:
      'Inspired by the ancient Yoruba craft of indigo resist-dyeing, the Adire Edit brings deep earthy blues, shibori-style patterns, and quiet elegance into everyday wear. Rich in texture, rooted in history.',
    palette: 'Indigo · Earth · Bone',
    wrapperBg: 'bg-adire',
    ringBorder: 'border-gold/25',
    imageBorder: 'border-gold/20',
    badgeBg: 'bg-gold/15 text-gold',
    heading: 'text-ivory',
    body: 'text-ivory/65',
    detail: 'text-gold/60',
    cta: 'border-ivory/30 text-ivory hover:bg-ivory hover:text-adire',
  },
  {
    name: 'Ankara Ready',
    image: '/images/outfit2.jpg',
    tagline: 'Bold, Every Day',
    description:
      'Our everyday wear collection in the boldest Ankara prints available. Midi skirts, shirt dresses, co-ord sets — designed for the woman who refuses to be invisible. Unapologetically vibrant.',
    palette: 'Flame · Ivory · Forest Green',
    wrapperBg: 'bg-ankara',
    ringBorder: 'border-ivory/15',
    imageBorder: 'border-ivory/20',
    badgeBg: 'bg-ivory/10 text-ivory',
    heading: 'text-ivory',
    body: 'text-ivory/65',
    detail: 'text-ivory/50',
    cta: 'border-ivory/30 text-ivory hover:bg-ivory hover:text-ankara',
  },
  {
    name: 'Asooke Luxe',
    image: '/images/outfit3.jpg',
    tagline: 'Elevated Occasionwear',
    description:
      'When the moment calls for grandeur, Asooke answers. Our Luxe line transforms hand-woven Asooke fabric into modern gele wraps, evening sets, and ceremony pieces that command every room they enter.',
    palette: 'Gold · Deep Plum · Ivory',
    wrapperBg: 'bg-earth',
    ringBorder: 'border-gold/30',
    imageBorder: 'border-gold/25',
    badgeBg: 'bg-gold/20 text-gold',
    heading: 'text-ivory',
    body: 'text-ivory/65',
    detail: 'text-gold/60',
    cta: 'border-gold/40 text-gold hover:bg-gold hover:text-earth',
  },
]

export default function Collections() {
  return (
    <section id="collections" className="section-padding bg-adire-dark">
      <div className="section-container">
        <FadeIn>
          <div className="mb-14">
            <p className="eyebrow text-gold mb-4">The Collections</p>
            <h2 className="font-serif text-4xl md:text-5xl leading-tight text-ivory max-w-xl">
              Three Fabrics. One Story.
              <br />
              <span className="text-ankara italic">Your Story.</span>
            </h2>
          </div>
        </FadeIn>

        {/* Mobile: horizontal snap-scroll / Desktop: staggered grid */}
        <div
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory scrollbar-hide -mx-6 px-6 pb-6
                      md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-3 md:overflow-x-visible md:items-start"
        >
          {collections.map((col, i) => (
            <motion.div
              key={col.name}
              className={`snap-start shrink-0 w-[82vw] sm:w-[58vw] md:w-auto
                          ${i === 1 ? 'md:mt-20' : ''}
                          ${col.wrapperBg} p-8 lg:p-10 flex flex-col relative overflow-hidden group`}
              initial={{ opacity: 0, x: i % 2 === 0 ? -80 : 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Decorative ring */}
              <div
                className={`absolute top-0 right-0 w-48 h-48 rounded-full border ${col.ringBorder} -translate-y-1/2 translate-x-1/2 opacity-50 pointer-events-none`}
              />

              {/* Collection photo */}
              <div className={`aspect-[4/3] mb-8 relative overflow-hidden border ${col.imageBorder}`}>
                <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-110">
                  <Image
                    src={col.image}
                    alt={col.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 82vw, 33vw"
                  />
                </div>
              </div>

              {/* Badge */}
              <span className={`inline-block self-start px-3 py-1 text-[10px] font-sans tracking-widest uppercase mb-4 ${col.badgeBg}`}>
                {col.tagline}
              </span>

              <h3 className={`font-serif text-3xl mb-3 ${col.heading}`}>{col.name}</h3>
              <p className={`font-sans text-sm leading-relaxed mb-6 flex-1 ${col.body}`}>
                {col.description}
              </p>
              <p className={`font-sans text-[10px] tracking-widest uppercase mb-8 ${col.detail}`}>
                {col.palette}
              </p>

              <a
                href="#contact"
                className={`font-sans text-xs tracking-widest uppercase border px-6 py-3 self-start transition-colors duration-300 ${col.cta}`}
              >
                Shop Now
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
