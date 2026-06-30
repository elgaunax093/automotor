'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'
import { Button } from '@/components/ui/Button'

const navLinks = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Detailing', href: '#detailing' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Reseñas', href: '#resenas' },
  { label: 'Contacto', href: '#contacto' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 80, damping: 18, delay: 0.2 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-am-bg/85 backdrop-blur-xl border-b border-am-border shadow-[0_2px_40px_rgba(0,0,0,0.4)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-[72px] flex items-center justify-between">
          <a href="#" className="flex items-center">
            <Image
              src="/logo.png"
              alt="Auto Motor & Detailing Club Pamplona"
              width={160}
              height={60}
              className="h-11 w-auto object-contain"
              priority
            />
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-sans text-[14px] text-am-muted hover:text-am-text transition-colors duration-200 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-am-orange transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:642390769"
              className="flex items-center gap-2 font-sans text-[13px] text-am-muted hover:text-am-text transition-colors"
            >
              <Phone size={14} className="text-am-orange" />
              642 39 07 69
            </a>
            <Button variant="primary" size="sm" href="https://wa.me/34642390769">
              Reserva cita
            </Button>
          </div>

          <button
            className="lg:hidden p-2 text-am-muted hover:text-am-text"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed top-[72px] left-0 right-0 z-40 bg-am-bg/95 backdrop-blur-xl border-b border-am-border lg:hidden"
          >
            <nav className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-sans text-[16px] text-am-muted hover:text-am-text py-2 border-b border-am-border transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 flex flex-col gap-3">
                <a href="tel:642390769" className="flex items-center gap-2 font-sans text-[14px] text-am-muted">
                  <Phone size={14} className="text-am-orange" />
                  642 39 07 69
                </a>
                <Button variant="primary" size="md" href="https://wa.me/34642390769">
                  Reserva cita por WhatsApp
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
