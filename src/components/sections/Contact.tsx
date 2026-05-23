'use client'

import FadeIn from '@/components/ui/FadeIn'

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-ivory">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

          {/* Left — brand info & links */}
          <FadeIn>
            <div>
              <p className="eyebrow mb-4">Get in Touch</p>
              <h2 className="heading-lg mb-6">
                Shop, Collaborate,
                <br />
                <span className="text-ankara">Connect With Us</span>
              </h2>
              <div className="w-14 h-1 bg-ankara mb-8 rounded-full" />

              <p className="text-ink/60 leading-relaxed mb-10 max-w-sm">
                Got a question about sizing? Want to order a specific print? We are always
                ready to help — reach us on Instagram or WhatsApp for the fastest response.
              </p>

              <ul className="space-y-7">
                <li>
                  <span className="eyebrow block text-adire mb-2">Instagram</span>
                  <a
                    href="https://instagram.com/solastyleng"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 text-sm text-ink/70 hover:text-ankara transition-colors duration-200 group"
                  >
                    <span className="w-9 h-9 rounded-full bg-ankara/10 flex items-center justify-center text-ankara text-xs font-bold font-sans group-hover:bg-ankara group-hover:text-ivory transition-colors duration-200">
                      IG
                    </span>
                    @solastyleng
                  </a>
                </li>

                <li>
                  <span className="eyebrow block text-adire mb-2">WhatsApp</span>
                  <a
                    href="https://wa.me/2348023573782"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 text-sm text-ink/70 hover:text-ankara transition-colors duration-200 group"
                  >
                    <span className="w-9 h-9 rounded-full bg-ankara/10 flex items-center justify-center text-ankara text-xs font-bold font-sans group-hover:bg-ankara group-hover:text-ivory transition-colors duration-200">
                      WA
                    </span>
                    +234 802 357 3782
                  </a>
                </li>

                <li>
                  <span className="eyebrow block text-adire mb-2">Email</span>
                  <a
                    href="mailto:hello@solastyleng"
                    className="text-sm text-ink/70 hover:text-ankara transition-colors duration-200"
                  >
                    hello@solastyleng
                  </a>
                </li>
              </ul>
            </div>
          </FadeIn>

          {/* Right — inquiry form */}
          <FadeIn delay={0.15}>
            <form className="flex flex-col gap-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <label className="eyebrow block mb-3">Full Name</label>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="w-full border-b border-ink/20 bg-transparent pb-3 text-sm text-ink placeholder:text-ink/30 focus:outline-none focus:border-ankara transition-colors duration-200"
                  />
                </div>
                <div>
                  <label className="eyebrow block mb-3">Email Address</label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="w-full border-b border-ink/20 bg-transparent pb-3 text-sm text-ink placeholder:text-ink/30 focus:outline-none focus:border-ankara transition-colors duration-200"
                  />
                </div>
              </div>

              <div>
                <label className="eyebrow block mb-3">Phone / WhatsApp</label>
                <input
                  type="tel"
                  placeholder="+234 802 357 3782"
                  className="w-full border-b border-ink/20 bg-transparent pb-3 text-sm text-ink placeholder:text-ink/30 focus:outline-none focus:border-ankara transition-colors duration-200"
                />
              </div>

              <div>
                <label className="eyebrow block mb-3">Message</label>
                <textarea
                  rows={4}
                  placeholder="Tell us what you are looking for..."
                  className="w-full border-b border-ink/20 bg-transparent pb-3 text-sm text-ink placeholder:text-ink/30 focus:outline-none focus:border-ankara transition-colors duration-200 resize-none"
                />
              </div>

              <button type="submit" className="btn-primary self-start">
                Send Message
              </button>
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
