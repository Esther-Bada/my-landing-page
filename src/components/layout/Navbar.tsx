'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Collections', href: '#collections' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [visible, setVisible] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const lastY = useRef(0)

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY
      setScrolled(y > 60)
      if (y > 100) {
        setVisible(y < lastY.current)
      } else {
        setVisible(true)
      }
      lastY.current = y
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-ivory/96 backdrop-blur-sm shadow-sm' : 'bg-transparent'
      } ${visible ? 'translate-y-0' : '-translate-y-full'}`}
    >
      <div className="section-container flex items-center justify-between py-5">

        {/* Brand mark — full "SolaStyleNG" as one unit */}
        <Link href="/" className="flex items-baseline gap-0 group">
          <span
            className={`font-serif text-2xl tracking-wide font-medium transition-colors duration-300 ${
              scrolled ? 'text-ink' : 'text-ivory'
            }`}
          >
            SolaStyleNG
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-ankara mb-1 ml-0.5 group-hover:scale-150 transition-transform duration-300" />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`font-sans text-xs tracking-widest uppercase transition-colors duration-200 ${
                scrolled ? 'text-ink/60 hover:text-ankara' : 'text-ivory/70 hover:text-gold'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#collections"
          className={`hidden md:block font-sans text-xs tracking-widest uppercase px-6 py-3 transition-colors duration-300 ${
            scrolled
              ? 'bg-ankara text-ivory hover:bg-ankara-dark'
              : 'border border-ivory/50 text-ivory hover:bg-ivory hover:text-ink'
          }`}
        >
          Shop Now
        </a>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-px transition-all duration-300 ${scrolled ? 'bg-ink' : 'bg-ivory'} ${
              menuOpen ? 'rotate-45 translate-y-2' : ''
            }`}
          />
          <span
            className={`block w-6 h-px transition-all duration-300 ${scrolled ? 'bg-ink' : 'bg-ivory'} ${
              menuOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block w-6 h-px transition-all duration-300 ${scrolled ? 'bg-ink' : 'bg-ivory'} ${
              menuOpen ? '-rotate-45 -translate-y-2' : ''
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-ivory border-t border-ankara/20 px-6 py-8 flex flex-col gap-6">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-sans text-xs tracking-widest uppercase text-ink/70 hover:text-ankara"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a href="#collections" className="btn-primary text-center mt-2">
            Shop Now
          </a>
        </div>
      )}
    </header>
  )
}
