const services = [
  {
    number: '01',
    title: 'Custom Bridal',
    description:
      'Your wedding gown should be as unique as your love story. We work closely with each bride from first sketch to final fitting, producing the dress they have always imagined.',
    detail: 'Consultation · Design · Multiple Fittings · Delivery',
  },
  {
    number: '02',
    title: 'Bespoke Couture',
    description:
      'Occasion wear, executive wardrobe, or everyday luxury — we create garments tailored precisely to your measurements, lifestyle, and aesthetic sensibilities.',
    detail: 'All Occasions · Premium Fabrics · Fully Bespoke',
  },
  {
    number: '03',
    title: 'Style Consultation',
    description:
      'Not sure where to begin? Our private styling sessions help you discover your personal aesthetic, so every piece we create is unmistakably you.',
    detail: 'Private Session · Wardrobe Audit · Style Profile',
  },
]

export default function Services() {
  return (
    <section id="services" className="section-padding bg-ink">
      <div className="section-container">
        <div className="mb-16">
          <p className="eyebrow text-gold mb-4">What We Offer</p>
          <h2 className="heading-lg text-cream max-w-lg">
            The Art of Making
            <span className="text-gold"> Something Yours</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-cream/10">
          {services.map((service) => (
            <div
              key={service.number}
              className="bg-ink p-10 hover:bg-charcoal transition-colors duration-300 group"
            >
              <p className="font-serif text-5xl text-gold/20 group-hover:text-gold/50 transition-colors duration-300 mb-8">
                {service.number}
              </p>
              <h3 className="font-serif text-2xl text-cream mb-4">{service.title}</h3>
              <p className="text-cream/50 text-sm leading-relaxed mb-8">{service.description}</p>
              <p className="font-sans text-[10px] tracking-widest uppercase text-gold/60">
                {service.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a href="#contact" className="btn-primary">
            Discuss Your Vision
          </a>
        </div>
      </div>
    </section>
  )
}
