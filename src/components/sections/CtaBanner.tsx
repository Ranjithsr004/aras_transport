import { ArrowUpRight, Mail } from 'lucide-react'
import { images } from '@/data/images'
import { ButtonLink } from '@/components/ui/Button'
import { Parallax } from '@/components/ui/Parallax'
import { Reveal } from '@/components/ui/Reveal'
import { SmartImage } from '@/components/ui/SmartImage'

export function CtaBanner() {
  return (
    <section
      id="angebot"
      aria-labelledby="cta-title"
      className="relative isolate scroll-mt-24 overflow-hidden bg-ink py-24 text-cream sm:py-28 lg:py-36"
    >
      <div className="absolute inset-0">
        <Parallax className="h-full w-full" strength={34}>
          <SmartImage
            image={images.cta}
            alt="Transporter von ARAS vor einer Stadtkulisse bei Sonnenuntergang."
            sizes="100vw"
            className="h-full w-full object-cover object-center"
          />
        </Parallax>
      </div>
      <div aria-hidden="true" className="absolute inset-0 bg-ink/80" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-ink/25"
      />
      <div aria-hidden="true" className="grain absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 border border-cream/10 sm:inset-6"
      />

      <div className="container-luxe relative">
        <Reveal className="max-w-3xl border-l border-gold/50 pl-6 sm:pl-10">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-light sm:text-[11px]">
            Ihr nächster Schritt
          </p>
          <h2
            id="cta-title"
            className="mt-5 font-display text-[2.7rem] leading-[0.98] tracking-[-0.025em] text-balance sm:text-5xl lg:text-[4.4rem]"
          >
            Bereit für Ihren{' '}
            <span className="gold-text italic">nächsten Umzug?</span>
          </h2>
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-cream/65">
            Kontaktieren Sie uns und lassen Sie uns gemeinsam die passende
            Transportlösung finden.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <ButtonLink to="/#kontakt" size="lg">
              Jetzt Angebot anfragen
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink to="/#kontakt" variant="light" size="lg">
              Kontakt aufnehmen
              <Mail className="size-4" aria-hidden="true" />
            </ButtonLink>
          </div>
          <p className="mt-8 text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-light/70">
            Schnell. Sicher. Zuverlässig. Fair.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
