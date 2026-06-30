'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Tag } from 'lucide-react'

export function PromoBanner() {
  return (
    <section className="py-4 bg-am-bg">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 80, damping: 16 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-am-orange via-[#D44F0A] to-am-orange-g p-8 lg:p-12"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          <div className="absolute bottom-0 left-1/4 w-48 h-48 bg-am-navy/30 rounded-full blur-[60px] pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-start gap-5">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                <Tag size={22} className="text-white" />
              </div>
              <div>
                <div className="font-sans text-[12px] font-medium tracking-[0.1em] uppercase text-white/70 mb-1">
                  Promoción especial
                </div>
                <h3 className="font-display text-[22px] lg:text-[28px] font-bold text-white tracking-tight leading-tight">
                  Compra 4 neumáticos y llévate{' '}
                  <span className="underline decoration-white/50">un lavado exterior gratis</span>
                </h3>
                <p className="font-sans text-[15px] text-white/75 mt-2">
                  Cualquier marca · Montaje incluido · Desde 39,99€/ud.
                </p>
              </div>
            </div>
            <a
              href="https://wa.me/34642390769"
              className="flex-shrink-0 inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-am-orange font-sans font-semibold text-[15px] hover:bg-white/90 transition-all duration-200 whitespace-nowrap"
            >
              Aprovecha la oferta
              <ArrowRight size={16} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
