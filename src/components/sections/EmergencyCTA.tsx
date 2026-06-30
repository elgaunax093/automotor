'use client'

import { motion } from 'framer-motion'
import { Phone, Zap } from 'lucide-react'

export function EmergencyCTA() {
  return (
    <section className="py-24 lg:py-32 bg-am-surface relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-am-orange/10 rounded-full blur-[120px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 80, damping: 18 }}
        className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10"
      >
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-am-orange/30 bg-am-orange/10 text-am-orange text-[13px] font-medium mb-8">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-am-orange opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-am-orange" />
          </span>
          Disponibles ahora
        </div>
        <h2 className="font-display text-[42px] lg:text-[64px] font-bold tracking-tighter text-am-text mb-4 leading-tight">
          ¿Tienes un pinchazo? <span className="text-gradient-orange">Llamanos.</span>
        </h2>
        <p className="font-sans text-[17px] lg:text-[19px] text-am-muted mb-10 max-w-xl mx-auto">
          Servicio de emergencias 24 horas. Atendemos pinchazos en Pamplona y alrededores sin demora.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <motion.a
            href="tel:642390769"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 15 }}
            className="inline-flex items-center gap-3 px-9 py-4 rounded-xl bg-am-orange text-white font-sans font-semibold text-[17px] hover:bg-am-orange-h hover:shadow-[0_0_50px_rgba(232,91,16,0.4)] transition-all duration-300"
          >
            <Phone size={20} />
            642 39 07 69
          </motion.a>
          <motion.a
            href="https://wa.me/34642390769"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 15 }}
            className="inline-flex items-center gap-3 px-9 py-4 rounded-xl border border-am-border bg-am-surface text-am-text font-sans font-semibold text-[17px] hover:border-am-border-h hover:bg-am-raised transition-all duration-300"
          >
            <Zap size={20} className="text-am-orange" />
            Escríbenos por WhatsApp
          </motion.a>
        </div>
      </motion.div>
    </section>
  )
}
