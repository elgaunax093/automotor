'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

const brandLogos = [
  { name: 'Hyundai', src: '/brands/hyundai.png' },
  { name: 'Toyota', src: '/brands/toyota.png' },
]

const brandNames = [
  'Volkswagen',
  'BMW',
  'Mercedes',
  'Renault',
  'Ford',
  'Seat',
  'Peugeot',
  'Opel',
  'Hyundai',
  'Toyota',
]

function BrandRow() {
  return (
    <div className="flex items-center gap-16 px-8 flex-shrink-0">
      {brandLogos.map((brand) => (
        <div
          key={brand.src}
          className="relative h-10 w-28 flex-shrink-0 opacity-40 hover:opacity-100 transition-opacity grayscale hover:grayscale-0"
        >
          <Image src={brand.src} alt={brand.name} fill className="object-contain" />
        </div>
      ))}
      {brandNames.map((name) => (
        <span
          key={name}
          className="font-display text-[18px] lg:text-[20px] font-semibold tracking-tight text-am-chrome whitespace-nowrap opacity-40 hover:opacity-100 transition-opacity grayscale hover:grayscale-0"
        >
          {name}
        </span>
      ))}
    </div>
  )
}

export function Brands() {
  return (
    <section className="py-12 bg-am-surface border-y border-am-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-8">
        <p className="text-center font-sans text-[12px] font-medium tracking-[0.12em] uppercase text-am-muted">
          Trabajamos con todas las marcas
        </p>
      </div>

      <div className="relative w-full overflow-hidden">
        <motion.div
          className="flex w-max"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        >
          <BrandRow />
          <BrandRow />
        </motion.div>
      </div>
    </section>
  )
}
