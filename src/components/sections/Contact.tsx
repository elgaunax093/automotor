'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, Phone, Clock, MessageCircle } from 'lucide-react'
import { staggerContainer, fadeUp } from '@/components/ui/motion-variants'
import { SectionLabel } from '@/components/ui/SectionLabel'

const hours = [
  { day: 'Lunes', h: '9:00 – 14:00 / 16:00 – 20:00' },
  { day: 'Martes', h: '9:00 – 14:00 / 16:00 – 20:00' },
  { day: 'Miércoles', h: '9:00 – 14:00 / 16:00 – 20:00' },
  { day: 'Jueves', h: '9:00 – 14:00 / 16:00 – 20:00' },
  { day: 'Viernes', h: '9:00 – 14:00 / 16:00 – 20:00' },
  { day: 'Sábado', h: '9:00 – 14:00 / 16:00 – 20:00' },
  { day: 'Domingo', h: 'Cerrado', closed: true },
]

export function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="contacto" className="py-24 lg:py-32 bg-am-bg" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="max-w-2xl mb-16"
        >
          <motion.div variants={fadeUp}>
            <SectionLabel>Contacto</SectionLabel>
          </motion.div>
          <motion.h2 variants={fadeUp} className="font-display text-[40px] lg:text-[56px] font-bold tracking-tighter text-am-text">
            Estamos en <span className="text-gradient-orange">Pamplona</span>, para ti.
          </motion.h2>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="lg:col-span-2 flex flex-col gap-5"
          >
            <motion.div variants={fadeUp} className="p-6 rounded-2xl border border-am-border bg-am-surface">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-am-navy/30 flex items-center justify-center text-am-orange">
                  <MapPin size={18} />
                </div>
                <div>
                  <div className="font-display text-[13px] font-semibold tracking-[0.08em] uppercase text-am-muted mb-1">
                    Dirección
                  </div>
                  <p className="font-sans text-[15px] text-am-text leading-relaxed">
                    Calle del Sadar, 6, bajo
                    <br />
                    31006 Pamplona, Navarra
                  </p>
                  <a
                    href="https://maps.google.com/?q=Calle+del+Sadar+6+Pamplona"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-3 font-sans text-[13px] text-am-orange hover:text-am-orange-h underline underline-offset-2"
                  >
                    Ver en Google Maps →
                  </a>
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="p-6 rounded-2xl border border-am-border bg-am-surface">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-am-navy/30 flex items-center justify-center text-am-orange">
                  <Phone size={18} />
                </div>
                <div>
                  <div className="font-display text-[13px] font-semibold tracking-[0.08em] uppercase text-am-muted mb-1">
                    Teléfono
                  </div>
                  <a href="tel:642390769" className="font-display text-[22px] font-bold text-am-text hover:text-am-orange transition-colors">
                    642 39 07 69
                  </a>
                </div>
              </div>
            </motion.div>

            <motion.a
              variants={fadeUp}
              href="https://wa.me/34642390769"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="p-6 rounded-2xl border border-green-900/40 bg-green-950/20 hover:border-green-700/50 hover:bg-green-950/30 transition-all duration-300 group"
            >
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-green-900/40 flex items-center justify-center text-green-400">
                  <MessageCircle size={18} />
                </div>
                <div>
                  <div className="font-display text-[13px] font-semibold tracking-[0.08em] uppercase text-green-600 mb-0.5">
                    WhatsApp
                  </div>
                  <span className="font-display text-[16px] font-semibold text-am-text group-hover:text-green-400 transition-colors">
                    Escríbenos ahora →
                  </span>
                </div>
              </div>
            </motion.a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="lg:col-span-3 p-8 rounded-3xl border border-am-border bg-am-surface"
          >
            <div className="flex items-center gap-3 mb-6">
              <Clock size={18} className="text-am-orange" />
              <h3 className="font-display text-[16px] font-semibold text-am-text tracking-tight">Horario de apertura</h3>
            </div>
            <div className="space-y-3">
              {hours.map((item, i) => (
                <motion.div
                  key={item.day}
                  initial={{ opacity: 0, x: -16 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.06, type: 'spring', stiffness: 100, damping: 16 }}
                  className={`flex items-center justify-between py-3 border-b border-am-border last:border-0 ${item.closed ? 'opacity-40' : ''}`}
                >
                  <span className="font-sans text-[14px] text-am-muted">{item.day}</span>
                  <span className={`font-sans text-[14px] font-medium ${item.closed ? 'text-am-muted' : 'text-am-text'}`}>
                    {item.h}
                  </span>
                </motion.div>
              ))}
            </div>
            <div className="mt-6 p-4 rounded-xl bg-am-orange/10 border border-am-orange/20">
              <p className="font-sans text-[13px] text-am-orange font-medium">
                🚨 Servicio de pinchazos disponible fuera de horario. Llámanos.
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="mt-8 rounded-3xl overflow-hidden border border-am-border h-[280px] lg:h-[340px]"
        >
          <iframe
            src="https://www.google.com/maps?q=Calle+del+Sadar+6+Pamplona&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Auto Motor Pamplona - Calle del Sadar 6"
          />
        </motion.div>
      </div>
    </section>
  )
}
