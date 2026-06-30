import Image from 'next/image'
import { Phone, MapPin, MessageCircle } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-am-surface border-t border-am-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <Image
              src="/logo.png"
              alt="Auto Motor & Detailing Club Pamplona"
              width={140}
              height={52}
              className="h-12 w-auto object-contain mb-4"
            />
            <p className="font-sans text-[14px] text-am-muted leading-relaxed max-w-xs">
              Mantenimiento profesional y detailing de élite para tu vehículo en Pamplona.
            </p>
          </div>

          <div>
            <h4 className="font-display text-[13px] font-semibold tracking-[0.1em] uppercase text-am-chrome mb-5">
              Servicios
            </h4>
            <ul className="space-y-2.5">
              {[
                'Cambio de aceite',
                'Cambio de frenos',
                'Cambio de neumáticos',
                'Pinchazos 24h',
                'Detallado profesional',
                'Pulido de faros',
                'Revisión pre-ITV',
              ].map((s) => (
                <li key={s}>
                  <span className="font-sans text-[14px] text-am-muted hover:text-am-text transition-colors cursor-default">
                    {s}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-[13px] font-semibold tracking-[0.1em] uppercase text-am-chrome mb-5">
              Contacto
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-am-orange mt-0.5 flex-shrink-0" />
                <span className="font-sans text-[14px] text-am-muted">
                  Calle del Sadar, 6, bajo
                  <br />
                  31006 Pamplona
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} className="text-am-orange flex-shrink-0" />
                <a href="tel:642390769" className="font-sans text-[14px] text-am-muted hover:text-am-text transition-colors">
                  642 39 07 69
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle size={15} className="text-green-500 flex-shrink-0" />
                <a
                  href="https://wa.me/34642390769"
                  className="font-sans text-[14px] text-am-muted hover:text-green-400 transition-colors"
                >
                  WhatsApp directo
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-am-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-sans text-[13px] text-am-subtle">
            © 2026 Auto Motor & Detailing Club Pamplona. Todos los derechos reservados.
          </p>
          <p className="font-sans text-[12px] text-am-subtle">Calle del Sadar, 6 · Pamplona · 642 39 07 69</p>
        </div>
      </div>
    </footer>
  )
}
