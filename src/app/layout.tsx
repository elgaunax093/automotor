import type { Metadata } from 'next'
import { Inter, Syne } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  weight: ['600', '700', '800'],
})

export const metadata: Metadata = {
  title: 'Auto Motor & Detailing Club Pamplona | Mantenimiento y Detailing Profesional',
  description:
    'Servicio profesional de mantenimiento y detailing de coches en Pamplona. Pinchazos 24h, cambio de aceite, frenos, neumáticos y detailing de lujo. Calle del Sadar, 6.',
  keywords:
    'taller coches pamplona, detailing pamplona, cambio aceite pamplona, pinchazos 24h pamplona, pulido faros pamplona',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${syne.variable} scroll-smooth`}>
      <body className="bg-am-bg text-am-text antialiased overflow-x-hidden">{children}</body>
    </html>
  )
}
