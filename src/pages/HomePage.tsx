import { useMemo } from 'react'
import { Seo } from '@/components/seo/Seo'
import { Hero } from '@/components/sections/Hero'
import { ValueStrip } from '@/components/sections/ValueStrip'
import { Services } from '@/components/sections/Services'
import { About } from '@/components/sections/About'
import { WhyUs } from '@/components/sections/WhyUs'
import { Process } from '@/components/sections/Process'
import { Gallery } from '@/components/sections/Gallery'
import { CtaBanner } from '@/components/sections/CtaBanner'
import { Contact } from '@/components/sections/Contact'
import { buildLocalBusinessJsonLd } from '@/lib/structuredData'

export function HomePage() {
  const jsonLd = useMemo(() => buildLocalBusinessJsonLd(), [])

  return (
    <>
      <Seo
        title="ARAS Transport und Umzüge – Umzüge, Transporte & Montage"
        description="ARAS Transport und Umzüge ist Ihr Partner für Privatumzüge, Firmenumzüge, Transporte, Paketlieferung und Möbelmontage. Schnell. Sicher. Zuverlässig. Fair."
        path="/"
        jsonLd={jsonLd}
      />
      <Hero />
      <ValueStrip />
      <Services />
      <About />
      <WhyUs />
      <Process />
      <Gallery />
      <CtaBanner />
      <Contact />
    </>
  )
}
