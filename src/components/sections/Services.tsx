'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Droplets,
  Disc,
  AlertTriangle,
  Car,
  Zap,
  ClipboardCheck,
  Sparkles,
  Star,
  Eye,
} from 'lucide-react'
import { fadeUp, staggerContainer, scaleIn } from '@/components/ui/motion-variants'
import { SectionLabel } from '@/components/ui/SectionLabel'

const maintenanceServices = [
  {
    icon: Droplets,
    title: 'Cambio de aceite',
    desc: 'Motor siempre en perfecto estado con aceites premium.',
    size: 'normal',
  },
  {
    icon: Disc,
    title: 'Frenos',
    desc: 'Pastillas y discos. Frena con total seguridad.',
    size: 'normal',
  },
  {
    icon: AlertTriangle,
    title: 'Pinchazos 24h',
    desc: 'Emergencias resueltas a cualquier hora. Siempre disponibles.',
    size: 'wide',
    featured: true,
  },
  {
    icon: Car,
    title: 'Neumáticos',
    desc: 'Marcas líderes desde 39,99€. Montaje incluido.',
    size: 'normal',
  },
  {
    icon: Zap,
    title: 'Diagnóstico',
    desc: 'Maquinaria profesional para detectar cualquier fallo.',
    size: 'normal',
  },
  {
    icon: ClipboardCheck,
    title: 'Revisión pre-ITV',
    desc: 'Pasa la ITV a la primera, sin sorpresas.',
    size: 'normal',
  },
]

const detailingServices = [
  {
    icon: Sparkles,
    title: 'Detallado completo',
    desc: 'Interior y exterior. Tu coche como si saliera del concesionario.',
    size: 'wide',
    featured: true,
  },
  {
    icon: Star,
    title: 'Pulido profesional',
    desc: 'Pintura brillante y protegida contra arañazos.',
    size: 'normal',
  },
  {
    icon: Eye,
    title: 'Pulimento de faros',
    desc: 'Resultados espectaculares. Visibilidad y estética restauradas.',
    size: 'normal',
  },
  {
    icon: Droplets,
    title: 'Lavado exterior',
    desc: 'Acabado impecable con productos exclusivos.',
    size: 'normal',
  },
]

type Service = {
  icon: typeof Droplets
  title: string
  desc: string
  size: 'normal' | 'wide'
  featured?: boolean
}

function BentoCard({ service, delay = 0 }: { service: Service; delay?: number }) {
  const Icon = service.icon
  return (
    <motion.div
      variants={scaleIn}
      transition={{ delay }}
      whileHover={{ scale: 1.015, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
      className={`
        relative group p-6 lg:p-8 rounded-2xl border border-am-border
        bg-am-surface transition-all duration-300
        hover:border-am-border-h hover:bg-am-raised
        hover:shadow-[0_0_40px_rgba(26,54,96,0.2)]
        ${service.size === 'wide' ? 'col-span-2' : 'col-span-1'}
        ${service.featured ? 'bg-gradient-to-br from-am-navy/20 to-am-surface' : ''}
      `}
    >
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-am-navy/10 to-transparent pointer-events-none" />

      <div
        className={`
        inline-flex p-3 rounded-xl mb-5
        ${
          service.featured
            ? 'bg-am-orange/20 text-am-orange'
            : 'bg-am-raised text-am-chrome group-hover:bg-am-navy/30 group-hover:text-am-orange transition-all duration-300'
        }
      `}
      >
        <Icon size={22} />
      </div>
      <h3 className="font-display text-[18px] lg:text-[20px] font-semibold text-am-text mb-2 tracking-tight">
        {service.title}
      </h3>
      <p className="font-sans text-[14px] lg:text-[15px] text-am-muted leading-relaxed">{service.desc}</p>

      {service.featured && (
        <div className="absolute top-6 right-6 px-3 py-1 rounded-full bg-am-orange/15 border border-am-orange/30 text-am-orange text-[11px] font-medium tracking-wide uppercase">
          Destacado
        </div>
      )}
    </motion.div>
  )
}

export function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="servicios" className="py-24 lg:py-32 bg-am-bg" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="max-w-2xl mb-16 lg:mb-20"
        >
          <motion.div variants={fadeUp}>
            <SectionLabel>Nuestros Servicios</SectionLabel>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            className="font-display text-[40px] lg:text-[56px] font-bold tracking-tighter leading-tight text-am-text"
          >
            Todo lo que tu coche <span className="text-gradient-orange">necesita</span>, en un solo lugar.
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 font-sans text-[16px] lg:text-[18px] text-am-muted leading-relaxed">
            Desde el mantenimiento más técnico hasta el detailing más exigente. Experiencia, precisión y productos
            exclusivos en Pamplona.
          </motion.p>
        </motion.div>

        <div className="mb-16">
          <h3 className="font-display text-[14px] font-semibold tracking-[0.1em] uppercase text-am-chrome mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-am-orange" />
            Mantenimiento
          </h3>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {maintenanceServices.map((s, i) => (
              <BentoCard key={s.title} service={s as Service} delay={i * 0.08} />
            ))}
          </motion.div>
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-am-border to-transparent mb-16" />

        <div id="detailing">
          <h3 className="font-display text-[14px] font-semibold tracking-[0.1em] uppercase text-am-chrome mb-6 flex items-center gap-3">
            <span className="inline-block w-8 h-px bg-am-orange" />
            Detailing Club
          </h3>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {detailingServices.map((s, i) => (
              <BentoCard key={s.title} service={s as Service} delay={i * 0.08} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
