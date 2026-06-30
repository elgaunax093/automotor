'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'
import { Shield, Clock, Award, Users } from 'lucide-react'
import { fadeUp, staggerContainer } from '@/components/ui/motion-variants'
import { SectionLabel } from '@/components/ui/SectionLabel'

const pillars = [
  {
    icon: Clock,
    title: 'Pinchazos 24 horas',
    desc: 'Emergencias resueltas a cualquier hora del día. Llámanos y atendemos sin demora.',
  },
  {
    icon: Shield,
    title: 'Satisfacción garantizada',
    desc: 'Nuestros resultados hablan por sí solos. Cada cliente se va más que satisfecho.',
  },
  {
    icon: Award,
    title: 'Productos exclusivos',
    desc: 'Usamos productos profesionales de primera línea para cuidar cada detalle de tu vehículo.',
  },
  {
    icon: Users,
    title: 'Trato personalizado',
    desc: 'Seguimiento de taller a cada cliente. Tu coche es nuestra prioridad.',
  },
]

export function WhyUs() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="nosotros" className="py-24 lg:py-32 bg-am-surface" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="relative rounded-3xl overflow-hidden aspect-[4/5] lg:aspect-auto lg:h-[600px]"
          >
            <Image src="/detailing-macro.png" alt="Detailing profesional en Pamplona" fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-tr from-am-navy/40 to-transparent" />

            <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-am-bg/80 backdrop-blur-md border border-am-border">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {['⭐', '⭐', '⭐', '⭐', '⭐'].map((s, i) => (
                    <span key={i} className="text-[18px]">
                      {s}
                    </span>
                  ))}
                </div>
                <div>
                  <div className="font-display text-[15px] font-semibold text-am-text">+50 reseñas Google</div>
                  <div className="font-sans text-[13px] text-am-muted">Valoración media: 5.0</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div variants={staggerContainer} initial="hidden" animate={isInView ? 'visible' : 'hidden'}>
            <motion.div variants={fadeUp}>
              <SectionLabel>Por qué elegirnos</SectionLabel>
            </motion.div>
            <motion.h2
              variants={fadeUp}
              className="font-display text-[38px] lg:text-[52px] font-bold tracking-tighter leading-tight text-am-text mb-6"
            >
              Atentos a cada <span className="text-gradient-orange">detalle</span>, sin excepción.
            </motion.h2>
            <motion.p variants={fadeUp} className="font-sans text-[16px] lg:text-[18px] text-am-muted leading-relaxed mb-10">
              En Auto Motor no dejamos que ningún problema afecte a nuestros clientes. Desde una revisión rápida hasta
              un detailing completo, nos encargamos de todo con la máxima profesionalidad y productos de primera
              línea.
            </motion.p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {pillars.map((p) => (
                <motion.div key={p.title} variants={fadeUp} className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-am-navy/30 flex items-center justify-center text-am-orange">
                    <p.icon size={18} />
                  </div>
                  <div>
                    <h4 className="font-display text-[15px] font-semibold text-am-text mb-1">{p.title}</h4>
                    <p className="font-sans text-[14px] text-am-muted leading-relaxed">{p.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-12 lg:mt-16"
        >
          <motion.div
            variants={fadeUp}
            className="relative rounded-2xl overflow-hidden aspect-[4/3] border border-am-border"
          >
            <Image src="/services/servicio.png" alt="Servicio de mantenimiento Auto Motor" fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-am-bg/70 via-transparent to-transparent" />
          </motion.div>
          <motion.div
            variants={fadeUp}
            className="relative rounded-2xl overflow-hidden aspect-[4/3] border border-am-border"
          >
            <Image src="/services/material.png" alt="Productos y materiales profesionales" fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-am-bg/70 via-transparent to-transparent" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
