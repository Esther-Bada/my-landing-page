export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-adire-dark text-ivory">
      {/* Top accent bar */}
      <div className="h-1 bg-gradient-to-r from-adire via-ankara to-gold" />

      <div className="section-container py-16">
        {/* Brand + tagline */}
        <div className="text-center mb-14 pb-14 border-b border-ivory/10">
          <p className="font-serif text-4xl md:text-5xl text-ivory mb-3">
            SolaStyleNG
          </p>
          <p className="font-sans text-sm tracking-widest uppercase text-ankara">
            Wear Your Culture. Own Your Style.
          </p>
        </div>

        {/* Three-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-14">
          <div>
            <p className="eyebrow text-gold mb-5">About</p>
            <p className="text-ivory/50 text-sm leading-relaxed">
              Nigerian ready-to-wear fashion celebrating the beauty and boldness of
              African textiles — Adire, Ankara, and Asooke — for the modern woman.
            </p>
          </div>

          <div>
            <p className="eyebrow text-gold mb-5">Quick Links</p>
            <ul className="space-y-3 text-sm text-ivory/60">
              {['About', 'Collections', 'Gallery', 'Testimonials', 'Contact'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="hover:text-ankara transition-colors duration-200"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-gold mb-5">Connect</p>
            <ul className="space-y-4">
              <li>
                <a
                  href="https://instagram.com/SolaStyleNG"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-ivory/60 hover:text-ankara transition-colors duration-200 group"
                >
                  <span className="w-8 h-8 rounded-full border border-ivory/20 flex items-center justify-center text-[10px] font-bold font-sans group-hover:border-ankara group-hover:text-ankara transition-colors duration-200">
                    IG
                  </span>
                  @SolaStyleNG
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/2348023573782"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-ivory/60 hover:text-ankara transition-colors duration-200 group"
                >
                  <span className="w-8 h-8 rounded-full border border-ivory/20 flex items-center justify-center text-[10px] font-bold font-sans group-hover:border-ankara group-hover:text-ankara transition-colors duration-200">
                    WA
                  </span>
                  +234 802 357 3782
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@solastyleng.com"
                  className="text-sm text-ivory/50 hover:text-ankara transition-colors duration-200 ml-11"
                >
                  hello@solastyleng.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-ivory/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-ivory/25 text-xs tracking-wider">
            © {year} SolaStyleNG. All rights reserved.
          </p>
          <p className="text-ivory/25 text-xs tracking-widest uppercase">
            Made in Lagos · Worn Worldwide
          </p>
        </div>
      </div>
    </footer>
  )
}
