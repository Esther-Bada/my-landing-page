import FadeIn from '@/components/ui/FadeIn'
import BrandLogo from '@/components/ui/BrandLogo'

const stats = [
  { value: '3', label: 'Signature Collections' },
  { value: '100%', label: 'African Textiles' },
  { value: 'Made', label: 'in Lagos' },
]

export default function About() {
  return (
    <section id="about" className="section-padding bg-ivory overflow-hidden">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Content */}
          <FadeIn>
            <div>
              <p className="eyebrow mb-4">Who We Are</p>
              <h2 className="heading-lg mb-6">
                Born from African Fabric.
                <br />
                <span className="text-ankara">Made for the Modern Woman.</span>
              </h2>
              <div className="w-14 h-1 bg-ankara mb-8 rounded-full" />

              <p className="text-ink/70 leading-relaxed mb-5">
                SolaStyleNG is a Lagos-based ready-to-wear fashion brand rooted in the beauty
                of African textile traditions. We take Adire&apos;s earthy indigo mysticism,
                Ankara&apos;s bold and fearless prints, and Asooke&apos;s ceremonial grandeur —
                and we make them wearable for today&apos;s woman.
              </p>
              <p className="text-ink/70 leading-relaxed mb-10">
                Every piece is a celebration. Of where you come from. Of who you are. Of the
                woman you are becoming. SolaStyleNG is not just clothing — it is a cultural
                statement, stitched together with pride and purpose, designed for women who
                refuse to choose between heritage and modernity.
              </p>

              <a href="#collections" className="btn-outline-dark">
                Explore Collections
              </a>
            </div>
          </FadeIn>

          {/* Brand logo mark */}
          <FadeIn delay={0.15}>
            <div className="relative aspect-square max-w-md lg:max-w-full mx-auto bg-ivory flex items-center justify-center overflow-hidden border border-adire/8">

              {/* Adire dot-pattern background */}
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                  backgroundImage:
                    'radial-gradient(circle, rgba(43,26,130,0.055) 1.5px, transparent 1.5px)',
                  backgroundSize: '22px 22px',
                }}
              />

              {/* Thin gold corner brackets */}
              <div className="absolute top-5 left-5  w-10 h-10 border-t border-l border-gold/60" />
              <div className="absolute top-5 right-5 w-10 h-10 border-t border-r border-gold/60" />
              <div className="absolute bottom-5 left-5  w-10 h-10 border-b border-l border-gold/60" />
              <div className="absolute bottom-5 right-5 w-10 h-10 border-b border-r border-gold/60" />

              {/* The logo itself */}
              <BrandLogo size="md" />
            </div>
          </FadeIn>
        </div>

        {/* Stats bar */}
        <FadeIn delay={0.1}>
          <div className="mt-20 grid grid-cols-3 gap-8 border-t border-ink/10 pt-12">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-serif text-4xl md:text-5xl text-adire mb-2">{stat.value}</p>
                <p className="font-sans text-xs tracking-widest uppercase text-ink/40">{stat.label}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
