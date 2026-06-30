import { Navbar } from '@/components/sections/Navbar'
import { Hero } from '@/components/sections/Hero'
import { Brands } from '@/components/sections/Brands'
import { Services } from '@/components/sections/Services'
import { WhyUs } from '@/components/sections/WhyUs'
import { PromoBanner } from '@/components/sections/PromoBanner'
import { Testimonials } from '@/components/sections/Testimonials'
import { EmergencyCTA } from '@/components/sections/EmergencyCTA'
import { Contact } from '@/components/sections/Contact'
import { Footer } from '@/components/sections/Footer'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Brands />
      <Services />
      <WhyUs />
      <PromoBanner />
      <Testimonials />
      <EmergencyCTA />
      <Contact />
      <Footer />
    </main>
  )
}
