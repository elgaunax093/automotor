'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { staggerContainer, fadeUp } from '@/components/ui/motion-variants'
import { SectionLabel } from '@/components/ui/SectionLabel'

const reviews = [
  {
    name: 'Luis Ros Uriz',
    rating: 5,
    date: 'Hace 6 meses',
    text: 'Vine porque mi vehículo no pasó la ITV. Me atendió Isaías al instante. Son muy profesionales, atentos y detallistas. Me han resuelto el problema super rápido. Lo recomiendo, son muy majos.',
    service: 'Revisión pre-ITV',
  },
  {
    name: 'Eneko',
    rating: 5,
    date: 'Hace 8 meses',
    text: 'Me dejó el coche impoluto. Trato muy amable y simpático, comunicación muy sencilla. Totalmente recomendable.',
    service: 'Detailing',
    badge: 'Local Guide',
  },
  {
    name: 'Nerea Diez Pastor',
    rating: 5,
    date: 'Hace 6 meses',
    text: 'Llevé mi moto en muy malas condiciones y la arreglaron a la perfección, con mucho cuidado. Sin duda, volvería a llevarla.',
    service: 'Mantenimiento',
  },
  {
    name: 'Michel Gallo',
    rating: 5,
    date: 'Hace 8 meses',
    text: 'Pulido de faros: resultado espectacular y a buen precio. Trato fantástico. 100% recomendable, buen profesional.',
    service: 'Pulido de faros',
  },
  {
    name: 'Mael Perez',
    rating: 5,
    date: 'Hace 2 meses',
    text: 'Buen servicio, me arregló un pinchazo y quedó perfecto en un día festivo. Muy agradecido.',
    service: 'Pinchazos 24h',
  },
]

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} className="fill-am-orange text-am-orange" />
      ))}
    </div>
  )
}

export function Testimonials() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="resenas" className="py-24 lg:py-32 bg-am-bg" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16"
        >
          <div>
            <motion.div variants={fadeUp}>
              <SectionLabel>Reseñas reales</SectionLabel>
            </motion.div>
            <motion.h2 variants={fadeUp} className="font-display text-[38px] lg:text-[52px] font-bold tracking-tighter text-am-text">
              Lo que dicen <span className="text-gradient-orange">nuestros clientes</span>.
            </motion.h2>
          </div>
          <motion.div variants={fadeUp} className="flex items-center gap-3 lg:mb-2">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} size={20} className="fill-am-orange text-am-orange" />
              ))}
            </div>
            <span className="font-display text-[15px] font-semibold text-am-text">5.0</span>
            <span className="font-sans text-[14px] text-am-muted">en Google</span>
          </motion.div>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              variants={fadeUp}
              whileHover={{ scale: 1.015, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
              className={`
                relative p-6 lg:p-8 rounded-2xl border border-am-border bg-am-surface
                hover:border-am-border-h hover:bg-am-raised transition-all duration-300
                ${i === 0 ? 'lg:col-span-2' : ''}
              `}
            >
              <Quote size={32} className="text-am-navy mb-4 opacity-60" />

              <p className="font-sans text-[15px] lg:text-[16px] text-am-muted leading-relaxed mb-6">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-am-navy/30 flex items-center justify-center font-display font-bold text-am-chrome text-[16px]">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-display text-[14px] font-semibold text-am-text">
                      {review.name}
                      {review.badge && <span className="ml-2 text-[11px] text-am-orange font-normal">· {review.badge}</span>}
                    </div>
                    <div className="font-sans text-[12px] text-am-subtle">{review.date}</div>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <StarRating count={review.rating} />
                  <span className="font-sans text-[11px] text-am-subtle">{review.service}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
