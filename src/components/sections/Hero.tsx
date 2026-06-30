'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { ArrowRight, Phone } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { fadeUp, staggerContainer } from '@/components/ui/motion-variants'

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-am-bg">
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-car.png"
          alt="Detailing profesional de coches en Pamplona"
          fill
          className="object-cover object-center opacity-25"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-am-bg via-am-bg/90 to-am-bg/60" />
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-am-bg to-transparent" />
      </div>

      <div className="absolute top-1/4 left-1/4 w-[600px] h-[400px] bg-am-navy/20 rounded-full blur-[120px] z-0 pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 w-[300px] h-[300px] bg-am-orange/8 rounded-full blur-[100px] z-0 pointer-events-none" />

      <motion.div
        className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-[120px] pb-24 w-full"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <div className="max-w-4xl">
          <motion.div variants={fadeUp} className="mb-8">
            <Badge variant="orange" pulse>
              Servicio de emergencias · Pinchazos 24h
            </Badge>
          </motion.div>

          <motion.h1 variants={fadeUp} className="font-display font-bold tracking-tighter leading-[0.92] mb-6">
            <span className="text-gradient-navy text-[64px] lg:text-[88px] xl:text-[108px] block">Tu coche,</span>
            <span className="text-gradient-orange text-[64px] lg:text-[88px] xl:text-[108px] block">
              nuestra pasión.
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="font-sans text-[17px] lg:text-[19px] text-am-muted leading-relaxed max-w-xl mb-10"
          >
            Mantenimiento integral y detailing profesional en Pamplona. Años de experiencia, productos exclusivos y
            atención personalizada para que tu coche esté siempre impecable.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-wrap gap-4 mb-16">
            <Button variant="primary" size="lg" href="https://wa.me/34642390769">
              Reserva tu cita
              <ArrowRight size={18} />
            </Button>
            <Button variant="ghost" size="lg" href="#servicios">
              Ver servicios
            </Button>
            <a
              href="tel:642390769"
              className="inline-flex items-center gap-2 px-7 py-4 font-sans text-[16px] text-am-muted hover:text-am-text transition-colors"
            >
              <Phone size={16} className="text-am-orange" />
              642 39 07 69
            </a>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            className="flex flex-wrap gap-8 lg:gap-12 pt-8 border-t border-am-border"
          >
            {[
              { value: '24h', label: 'Emergencias' },
              { value: '100%', label: 'Satisfacción garantizada' },
              { value: '5★', label: 'Reseñas Google' },
            ].map((stat) => (
              <motion.div key={stat.label} variants={fadeUp}>
                <div className="font-display text-[32px] font-bold text-am-text tracking-tight">{stat.value}</div>
                <div className="font-sans text-[13px] text-am-muted mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-12 bg-gradient-to-b from-transparent via-am-orange to-transparent"
        />
      </motion.div>
    </section>
  )
}
