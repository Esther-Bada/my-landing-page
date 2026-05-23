import FadeIn from '@/components/ui/FadeIn'

const testimonials = [
  {
    quote:
      "I wore my SolaStyleNG Ankara co-ord set to my sister's introduction and I cannot tell you how many compliments I received. I felt so proud to represent my culture in the most stylish way.",
    name: 'Funmi A.',
    location: 'Lagos',
    collection: 'Ankara Ready',
  },
  {
    quote:
      "The Adire jacket is unlike anything I own. The colour, the texture — you can feel the story in every stitch. SolaStyleNG truly understands what African fashion can be when it is done with intention.",
    name: 'Ngozi E.',
    location: 'Abuja',
    collection: 'Adire Edit',
  },
  {
    quote:
      "My Asooke Luxe set made me feel like royalty at my cousin's wedding. Modern, beautiful, and unmistakably Nigerian. Every eye in that room found me — and I was ready for every single one.",
    name: 'Yetunde K.',
    location: 'London',
    collection: 'Asooke Luxe',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-padding bg-adire overflow-hidden">
      <div className="section-container">
        <FadeIn>
          <div className="mb-14 text-center">
            <p className="eyebrow text-gold mb-4">Our Customers</p>
            <h2 className="font-serif text-4xl md:text-5xl leading-tight text-ivory">
              Style that Speaks.
              <br />
              <span className="text-gold italic">Culture that Connects.</span>
            </h2>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <FadeIn key={i} delay={i * 0.12}>
              <div className="border border-ivory/10 p-8 bg-adire-dark/30 hover:border-gold/40 transition-colors duration-300 h-full flex flex-col">
                <p className="font-serif text-5xl text-ankara leading-none mb-4">&ldquo;</p>
                <p className="font-sans text-ivory/70 leading-relaxed text-sm mb-8 flex-1">
                  {t.quote}
                </p>
                <div className="border-t border-ivory/10 pt-5 flex items-end justify-between gap-3">
                  <div>
                    <p className="font-serif text-ivory text-lg">{t.name}</p>
                    <p className="font-sans text-[10px] tracking-widest uppercase text-ivory/40 mt-1">
                      {t.location}
                    </p>
                  </div>
                  <span className="font-sans text-[10px] tracking-widest uppercase text-gold/70 border border-gold/30 px-3 py-1 shrink-0">
                    {t.collection}
                  </span>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
